import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccountSchema = v.object({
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
})

export type Account = v.InferOutput<typeof AccountSchema>

export const OrderSchema = v.object({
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
})

export type Order = v.InferOutput<typeof OrderSchema>

export const OcoOrderSchema = v.object({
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
})

export type OcoOrder = v.InferOutput<typeof OcoOrderSchema>

export const MarginOcoOrderSchema = v.object({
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
})

export type MarginOcoOrder = v.InferOutput<typeof MarginOcoOrderSchema>

export const OrderDetailsSchema = v.object({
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
})

export type OrderDetails = v.InferOutput<typeof OrderDetailsSchema>

export const OrderResponseAckSchema = v.object({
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
})

export type OrderResponseAck = v.InferOutput<typeof OrderResponseAckSchema>

export const OrderResponseResultSchema = v.object({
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
})

export type OrderResponseResult = v.InferOutput<typeof OrderResponseResultSchema>

export const OrderResponseFullSchema = v.object({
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
})

export type OrderResponseFull = v.InferOutput<typeof OrderResponseFullSchema>

export const MarginOrderSchema = v.object({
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
})

export type MarginOrder = v.InferOutput<typeof MarginOrderSchema>

export const MarginOrderDetailSchema = v.object({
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
})

export type MarginOrderDetail = v.InferOutput<typeof MarginOrderDetailSchema>

export const CanceledMarginOrderDetailSchema = v.object({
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
})

export type CanceledMarginOrderDetail = v.InferOutput<typeof CanceledMarginOrderDetailSchema>

export const MarginOrderResponseAckSchema = v.object({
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
})

export type MarginOrderResponseAck = v.InferOutput<typeof MarginOrderResponseAckSchema>

export const MarginOrderResponseResultSchema = v.object({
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
})

export type MarginOrderResponseResult = v.InferOutput<typeof MarginOrderResponseResultSchema>

export const MarginOrderResponseFullSchema = v.object({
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
})

export type MarginOrderResponseFull = v.InferOutput<typeof MarginOrderResponseFullSchema>

export const MarginTradeSchema = v.object({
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
})

export type MarginTrade = v.InferOutput<typeof MarginTradeSchema>

export const MarginTransferDetailsSchema = v.object({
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
})

export type MarginTransferDetails = v.InferOutput<typeof MarginTransferDetailsSchema>

export const IsolatedMarginAccountInfoSchema = v.object({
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
})

export type IsolatedMarginAccountInfo = v.InferOutput<typeof IsolatedMarginAccountInfoSchema>

export const BookTickerSchema = v.object({
  symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBBTC'] })),
  bidPrice: v.pipe(v.string(), v.metadata({ examples: ['16.36240000'] })),
  bidQty: v.pipe(v.string(), v.metadata({ examples: ['256.78000000'] })),
  askPrice: v.pipe(v.string(), v.metadata({ examples: ['16.36450000'] })),
  askQty: v.pipe(v.string(), v.metadata({ examples: ['12.56000000'] })),
})

export type BookTicker = v.InferOutput<typeof BookTickerSchema>

export const BookTickerListSchema = v.array(BookTickerSchema)

export type BookTickerList = v.InferOutput<typeof BookTickerListSchema>

export const PriceTickerSchema = v.object({
  symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBBTC'] })),
  price: v.pipe(v.string(), v.metadata({ examples: ['0.17160000'] })),
})

export type PriceTicker = v.InferOutput<typeof PriceTickerSchema>

export const PriceTickerListSchema = v.array(PriceTickerSchema)

export type PriceTickerList = v.InferOutput<typeof PriceTickerListSchema>

export const RepaymentInfoSchema = v.object({
  loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
  remainingPrincipal: v.pipe(v.string(), v.metadata({ examples: ['100.5'] })),
  remainingInterest: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
  collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
  remainingCollateral: v.pipe(v.string(), v.metadata({ examples: ['5.253'] })),
  currentLTV: v.pipe(v.string(), v.metadata({ examples: ['0.25'] })),
  repayStatus: v.pipe(v.string(), v.metadata({ examples: ['Repaying'] })),
})

export type RepaymentInfo = v.InferOutput<typeof RepaymentInfoSchema>

export const RepaymentInfo2Schema = v.object({
  loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
  collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
  repayStatus: v.pipe(v.string(), v.metadata({ examples: ['Repaying'] })),
})

export type RepaymentInfo2 = v.InferOutput<typeof RepaymentInfo2Schema>

export const TickerSchema = v.object({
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
})

export type Ticker = v.InferOutput<typeof TickerSchema>

export const TickerListSchema = v.array(TickerSchema)

export type TickerList = v.InferOutput<typeof TickerListSchema>

export const DayTickerSchema = v.object({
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
})

export type DayTicker = v.InferOutput<typeof DayTickerSchema>

export const DayTickerListSchema = v.array(DayTickerSchema)

export type DayTickerList = v.InferOutput<typeof DayTickerListSchema>

export const MyTradeSchema = v.object({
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
})

export type MyTrade = v.InferOutput<typeof MyTradeSchema>

export const TransactionSchema = v.object({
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
})

export type Transaction = v.InferOutput<typeof TransactionSchema>

export const TradeSchema = v.object({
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
})

export type Trade = v.InferOutput<typeof TradeSchema>

export const AggTradeSchema = v.object({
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
})

export type AggTrade = v.InferOutput<typeof AggTradeSchema>

export const BnbBurnStatusSchema = v.object({
  spotBNBBurn: v.boolean(),
  interestBNBBurn: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
})

export type BnbBurnStatus = v.InferOutput<typeof BnbBurnStatusSchema>

export const SnapshotSpotSchema = v.object({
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
})

export type SnapshotSpot = v.InferOutput<typeof SnapshotSpotSchema>

export const SnapshotMarginSchema = v.object({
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
})

export type SnapshotMargin = v.InferOutput<typeof SnapshotMarginSchema>

export const SnapshotFuturesSchema = v.object({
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
})

export type SnapshotFutures = v.InferOutput<typeof SnapshotFuturesSchema>

export const SubAccountUSDTFuturesDetailsSchema = v.object({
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
})

export type SubAccountUSDTFuturesDetails = v.InferOutput<typeof SubAccountUSDTFuturesDetailsSchema>

export const SubAccountCOINFuturesDetailsSchema = v.object({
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
})

export type SubAccountCOINFuturesDetails = v.InferOutput<typeof SubAccountCOINFuturesDetailsSchema>

export const SubAccountUSDTFuturesSummarySchema = v.object({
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
})

export type SubAccountUSDTFuturesSummary = v.InferOutput<typeof SubAccountUSDTFuturesSummarySchema>

export const SubAccountCOINFuturesSummarySchema = v.object({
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
})

export type SubAccountCOINFuturesSummary = v.InferOutput<typeof SubAccountCOINFuturesSummarySchema>

export const SubAccountUSDTFuturesPositionRiskSchema = v.object({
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
})

export type SubAccountUSDTFuturesPositionRisk = v.InferOutput<
  typeof SubAccountUSDTFuturesPositionRiskSchema
>

export const SubAccountCOINFuturesPositionRiskSchema = v.object({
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
})

export type SubAccountCOINFuturesPositionRisk = v.InferOutput<
  typeof SubAccountCOINFuturesPositionRiskSchema
>

export const ErrorSchema = v.object({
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
})

export type Error = v.InferOutput<typeof ErrorSchema>

export const GetCrossMargingTransferHistoryTypeParamsSchema = v.picklist(['ROLL_IN', 'ROLL_OUT'])
export const SpotBNBBurnParamsSchema = v.pipe(
  v.picklist(['true', 'false']),
  v.metadata({ examples: ['true'] }),
)
export const InterestBNBBurnParamsSchema = v.pipe(
  v.picklist(['true', 'false']),
  v.metadata({ examples: ['false'] }),
)
export const DepositHistoryParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(-2147483648),
  v.maxValue(2147483647),
)
export const WithdrawHistoryParamsSchema = v.pipe(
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
)
export const QueryConvertTransferParamsSchema = v.picklist(['MAIN', 'CARD'])
export const QuerySubAccountListParamsSchema = v.picklist(['true', 'false'])
export const AssetParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))
export const AmountParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
  v.metadata({ examples: ['1.01'] }),
)
export const CurrentParamsSchema = v.pipe(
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
)
export const OptionalCoinParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))
export const CoinParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))
export const SideParamsSchema = v.pipe(
  v.picklist(['SELL', 'BUY']),
  v.metadata({ examples: ['SELL'] }),
)
export const OptionalSideParamsSchema = v.pipe(
  v.picklist(['SELL', 'BUY']),
  v.metadata({ examples: ['SELL'] }),
)
export const PositionSideParamsSchema = v.pipe(
  v.picklist(['BOTH', 'LONG', 'SHORT']),
  v.metadata({ examples: ['BOTH'] }),
)
export const SizeParamsSchema = v.pipe(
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
)
export const SymbolParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] }))
export const OptionalSymbolParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] }))
export const OptionalAssetParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))
export const LimitParamsSchema = v.pipe(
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
)
export const Limit50ParamsSchema = v.pipe(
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
)
export const ListenKeyParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'] }),
)
export const FromIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?\d+$/),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
)
export const OffsetParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(-2147483648),
  v.maxValue(2147483647),
)
export const OrderIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?\d+$/),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
)
export const OrderListIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?\d+$/),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
)
export const OrigClientOrderIdParamsSchema = v.string()
export const ListClientOrderIdParamsSchema = v.string()
export const NewClientOrderIdParamsSchema = v.string()
export const StrategyIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?\d+$/),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
)
export const StrategyTypeParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?\d+$/),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
)
export const NewOrderRespTypeParamsSchema = v.picklist(['ACK', 'RESULT', 'FULL'])
export const SelfTradePreventionModeParamsSchema = v.pipe(
  v.picklist(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']),
  v.metadata({ examples: ['EXPIRE_TAKER'] }),
)
export const OcoNewOrderRespTypeParamsSchema = v.picklist(['ACK', 'RESULT', 'FULL'])
export const StartTimeParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?\d+$/),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
)
export const EndTimeParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?\d+$/),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
)
export const StartTimeReqParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?\d+$/),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
)
export const EndTimeReqParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?\d+$/),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
)
export const CollateralCoinReqParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))
export const CollateralCoinParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))
export const CollateralAmountParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
  ),
  v.metadata({ examples: [50.5] }),
)
export const LoanCoinReqParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))
export const LoanCoinParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))
export const LoanAmountParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
  ),
  v.metadata({ examples: [100.1] }),
)
export const PriceParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
  v.metadata({ examples: [218] }),
)
export const OptionalPriceParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
  v.metadata({ examples: [219] }),
)
export const QuantityParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
  v.metadata({ examples: [1] }),
)
export const OptionalQuantityParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
  v.metadata({ examples: [1] }),
)
export const RecvWindowParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?\d+$/),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  v.metadata({ examples: [5000] }),
)
export const TimestampParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?\d+$/),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
)
export const TimeInForceParamsSchema = v.pipe(
  v.picklist(['GTC', 'IOC', 'FOK']),
  v.metadata({ examples: ['GTC'] }),
)
export const TypeParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?\d+$/),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
)
export const OrderTypeParamsSchema = v.pipe(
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
)
export const UnivTransferTypeParamsSchema = v.pipe(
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
)
export const SignatureParamsSchema = v.string()
export const StopPriceParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
  v.metadata({ examples: [221.01] }),
)
export const IsIsolatedMarginParamsSchema = v.picklist(['TRUE', 'FALSE'])
export const TransFromParamsSchema = v.pipe(
  v.picklist(['SPOT', 'ISOLATED_MARGIN']),
  v.metadata({ examples: ['SPOT'] }),
)
export const OptionalTransFromParamsSchema = v.pipe(
  v.picklist(['SPOT', 'ISOLATED_MARGIN']),
  v.metadata({ examples: ['SPOT'] }),
)
export const TransToParamsSchema = v.pipe(
  v.picklist(['SPOT', 'ISOLATED_MARGIN']),
  v.metadata({ examples: ['ISOLATED_MARGIN'] }),
)
export const OptionalTransToParamsSchema = v.pipe(
  v.picklist(['SPOT', 'ISOLATED_MARGIN']),
  v.metadata({ examples: ['ISOLATED_MARGIN'] }),
)
export const SymbolsParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['BTCUSDT,BNBUSDT,ADAUSDT'] }),
)
export const ArraySymbolsParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['["BTCUSDT","BNBBTC"]'] }),
)
export const TickerTypeParamsSchema = v.pipe(
  v.picklist(['FULL', 'MINI']),
  v.metadata({ examples: ['FULL'] }),
)
export const PermissionsParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ["'SPOT' or ['MARGIN','LEVERAGED']"] }),
)
export const TransactionTypeParamsSchema = v.pipe(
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
)
export const BeginTimeParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?\d+$/),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  v.metadata({ examples: [1626144956000] }),
)
export const PageParamsSchema = v.pipe(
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
)
export const RowsParamsSchema = v.pipe(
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
)
export const QuoteOrderQtyParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
)
export const IcebergQtyParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
)
export const FlexibleProductStatusParamsSchema = v.picklist([
  'ALL',
  'SUBSCRIBABLE',
  'UNSUBSCRIBABLE',
])
export const OptionalFlexibleProductStatusParamsSchema = v.picklist([
  'ALL',
  'SUBSCRIBABLE',
  'UNSUBSCRIBABLE',
])
export const OptionalFixedAndActivityProductStatusParamsSchema = v.picklist([
  'ALL',
  'SUBSCRIBABLE',
  'UNSUBSCRIBABLE',
])
export const FeaturedParamsSchema = v.picklist(['ALL', 'TRUE'])
export const FlexibleProductIdParamsSchema = v.string()
export const FixedAndActivityProjectIdParamsSchema = v.string()
export const FlexibleProductTypeParamsSchema = v.picklist(['FAST', 'NORMAL'])
export const FixedAndActivityProductTypeParamsSchema = v.picklist(['ACTIVITY', 'CUSTOMIZED_FIXED'])
export const SortByParamsSchema = v.picklist([
  'START_TIME',
  'LOT_SIZE',
  'INTEREST_RATE',
  'DURATION',
])
export const IsSortAscParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const ProjectIdParamsSchema = v.string()
export const LotParamsSchema = v.string()
export const NeedBtcValuationParamsSchema = v.picklist(['true', 'false'])
export const LendingTypeParamsSchema = v.picklist(['DAILY', 'ACTIVITY', 'CUSTOMIZED_FIXED'])
export const OptionalPositionIdParamsSchema = v.string()
export const PositionIdParamsSchema = v.string()
export const PositionStatusParamsSchema = v.picklist(['HOLDING', 'REDEEMED'])
export const UserNameParamsSchema = v.string()
export const AlgoParamsSchema = v.string()
export const PageIndexParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(-2147483648),
  v.maxValue(2147483647),
)
export const SortParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(-2147483648),
  v.maxValue(2147483647),
)
export const SortColumnParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(-2147483648),
  v.maxValue(2147483647),
)
export const WorkerStatusParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(-2147483648),
  v.maxValue(2147483647),
)
export const StartDateParamsSchema = v.string()
export const EndDateParamsSchema = v.string()
export const PageSizeParamsSchema = v.string()
export const SmallPageSizeParamsSchema = v.string()
export const ConfigIdParamsSchema = v.string()
export const ToPoolUserParamsSchema = v.string()
export const HashRateParamsSchema = v.string()
export const WorkerNameParamsSchema = v.string()
export const BlvtTokenNameParamsSchema = v.string()
export const OptionalBlvtTokenNameParamsSchema = v.string()
export const PoolIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?\d+$/),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
)
export const OptionalPoolIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?\d+$/),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
)
export const QuoteAssetParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['USDT'] }))
export const BaseAssetParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))
export const QuoteQtyParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
)
export const SubAccountEmailParamsSchema = v.string()
export const OptionalSubAccountEmailParamsSchema = v.string()
export const OptionalSubAccountFromEmailParamsSchema = v.string()
export const OptionalSubAccountToEmailParamsSchema = v.string()
export const SubAccountFromEmailParamsSchema = v.string()
export const SubAccountToEmailParamsSchema = v.string()
export const FromSymbolParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] }))
export const ToSymbolParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] }))
export const IsolatedSymbolParamsSchema = v.string()
export const ArchivedParamsSchema = v.string()
export const SideEffectTypeParamsSchema = v.picklist(['NO_SIDE_EFFECT', 'MARGIN_BUY', 'AUTO_REPAY'])
export const IntervalParamsSchema = v.pipe(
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
)
export const CrossMarginAccountTransferTypeParamsSchema = v.pipe(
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
)
export const LimitClientOrderIdParamsSchema = v.string()
export const LimitStrategyIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?\d+$/),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
)
export const LimitStrategyTypeParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?\d+$/),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
)
export const LimitIcebergQtyParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
)
export const StopClientOrderIdParamsSchema = v.string()
export const StopStrategyIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?\d+$/),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
)
export const StopStrategyTypeParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?\d+$/),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
)
export const OcoStopPriceParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
  ),
  v.metadata({ examples: [220] }),
)
export const StopLimitPriceParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
)
export const StopIcebergQtyParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
)
export const StopLimitTimeInForceParamsSchema = v.picklist(['GTC', 'FOK', 'IOC'])
export const SubAccountApiKeyParamsSchema = v.string()
export const IpRestrictParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const ThirdPartyParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const ThirdPartyNameParamsSchema = v.string()
export const IpAddressParamsSchema = v.string()
export const OptionalIpAddressParamsSchema = v.string()
export const VipLevelParamsSchema = v.pipe(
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
)
export const ClientTranIdParamsSchema = v.string()
export const OptionalTrailingDeltaParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
)
export const ProductIdParamsSchema = v.string()
export const OptionalIsIsolatedParamsSchema = v.string()
export const EmailParamsSchema = v.string()
export const PreventedMatchIdParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?\d+$/),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  v.metadata({ examples: [1] }),
)
export const CancelRestrictionsParamsSchema = v.pipe(
  v.picklist(['ONLY_NEW', 'ONLY_PARTIALLY_FILLED']),
  v.metadata({ examples: ['ONLY_NEW'] }),
)
export const NetworkParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))
export const TargetAssetParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))
export const AutoRepayParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
  v.metadata({ examples: [true] }),
)
export const AutoCompoundPlanParamsSchema = v.picklist(['NONE', 'STANDARD', 'ADVANCE'])
export const WorkingTypeParamsSchema = v.picklist(['LIMIT', 'LIMIT_MAKER'])
export const WorkingSideParamsSchema = v.picklist(['BUY', 'SELL'])
export const WorkingClientOrderIdParamsSchema = v.string()
export const WorkingPriceParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
)
export const WorkingQuantityParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
)
export const WorkingIcebergQtyParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
)
export const WorkingTimeInForceParamsSchema = v.picklist(['GTC', 'IOC', 'FOK'])
export const PendingTypeParamsSchema = v.picklist([
  'LIMIT',
  'MARKET',
  'STOP_LOSS',
  'STOP_LOSS_LIMIT',
  'TAKE_PROFIT',
  'TAKE_PROFIT_LIMIT',
  'LIMIT_MAKER',
])
export const PendingSideParamsSchema = v.picklist(['BUY', 'SELL'])
export const PendingClientOrderIdParamsSchema = v.string()
export const PendingPriceParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
)
export const PendingStopPriceParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
)
export const PendingTrailingDeltaParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
)
export const PendingQuantityParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
)
export const PendingIcebergQtyParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
)
export const PendingTimeInForceParamsSchema = v.picklist(['GTC', 'IOC', 'FOK'])
export const PendingAboveTypeParamsSchema = v.picklist([
  'LIMIT_MAKER',
  'STOP_LOSS',
  'STOP_LOSS_LIMIT',
])
export const PendingAboveClientOrderIdParamsSchema = v.string()
export const PendingAbovePriceParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
)
export const PendingAboveStopPriceParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
)
export const PendingAboveTrailingDeltaParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
)
export const PendingAboveIcebergQtyParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
)
export const PendingAboveTimeInForceParamsSchema = v.picklist(['GTC', 'IOC', 'FOK'])
export const PendingBelowTypeParamsSchema = v.picklist([
  'LIMIT_MAKER',
  'STOP_LOSS',
  'STOP_LOSS_LIMIT',
])
export const PendingBelowClientOrderIdParamsSchema = v.string()
export const PendingBelowPriceParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
)
export const PendingBelowStopPriceParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
)
export const PendingBelowTrailingDeltaParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
)
export const PendingBelowIcebergQtyParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
  v.metadata({ type: 'number' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.finite(),
)
export const PendingBelowTimeInForceParamsSchema = v.picklist(['GTC', 'IOC', 'FOK'])

export const ApiKeyAuthSecurityScheme = {
  name: 'X-MBX-APIKEY',
  in: 'header',
  description: 'Binance Public API Key',
  type: 'apiKey',
}

export const getApiV3PingHandler = defineHandler({ response: v.object({}) })

export const getApiV3TimeHandler = defineHandler({
  response: v.object({
    serverTime: v.pipe(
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
  }),
})

export const getApiV3ExchangeInfoHandler = defineHandler({
  query: v.partial(
    v.object({
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
      symbols: v.pipe(v.string(), v.metadata({ examples: ['["BTCUSDT","BNBBTC"]'] })),
      permissions: v.pipe(
        v.string(),
        v.metadata({ examples: ["'SPOT' or ['MARGIN','LEVERAGED']"] }),
      ),
    }),
  ),
  response: v.object({
    timezone: v.pipe(v.string(), v.metadata({ examples: ['UTC'] })),
    serverTime: v.pipe(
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
      v.metadata({ examples: [1592882214236] }),
    ),
    rateLimits: v.array(
      v.object({
        rateLimitType: v.pipe(v.string(), v.metadata({ examples: ['REQUEST_WEIGHT'] })),
        interval: v.pipe(v.string(), v.metadata({ examples: ['MINUTE'] })),
        intervalNum: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [1] }),
        ),
        limit: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [1200] }),
        ),
      }),
    ),
    exchangeFilters: v.array(v.object({})),
    symbols: v.array(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['ETHBTC'] })),
        status: v.pipe(v.string(), v.metadata({ examples: ['TRADING'] })),
        baseAsset: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
        baseAssetPrecision: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [8] }),
        ),
        quoteAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        quoteAssetPrecision: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [8] }),
        ),
        baseCommissionPrecision: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [8] }),
        ),
        quoteCommissionPrecision: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [8] }),
        ),
        orderTypes: v.array(v.pipe(v.string(), v.metadata({ examples: ['LIMIT'] }))),
        icebergAllowed: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        ocoAllowed: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        otoAllowed: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        quoteOrderQtyMarketAllowed: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        allowTrailingStop: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        cancelReplaceAllowed: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        isSpotTradingAllowed: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        isMarginTradingAllowed: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        filters: v.array(
          v.object({
            filterType: v.pipe(v.string(), v.metadata({ examples: ['PRICE_FILTER'] })),
            minPrice: v.pipe(v.string(), v.metadata({ examples: ['0.00000100'] })),
            maxPrice: v.pipe(v.string(), v.metadata({ examples: ['100000.00000000'] })),
            tickSize: v.pipe(v.string(), v.metadata({ examples: ['0.00000100'] })),
          }),
        ),
        permissions: v.array(v.pipe(v.string(), v.metadata({ examples: ['SPOT'] }))),
        permissionSets: v.array(
          v.array(v.pipe(v.string(), v.metadata({ examples: [['SPOT', 'MARGIN']] }))),
        ),
        defaultSelfTradePreventionMode: v.pipe(v.string(), v.metadata({ examples: ['NONE'] })),
        allowedSelfTradePreventionModes: v.array(
          v.pipe(v.string(), v.metadata({ examples: ['NONE'] })),
        ),
      }),
    ),
  }),
})

export const getApiV3DepthHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 5000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.maxValue(5000),
        ),
        '100',
      ),
      v.metadata({ examples: [100], default: 100 }),
    ),
  }),
  response: v.object({
    lastUpdateId: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    bids: v.array(v.array(v.string())),
    asks: v.array(v.array(v.string())),
  }),
})

export const getApiV3TradesHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    limit: v.optional(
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
    ),
  }),
  response: v.array(TradeSchema),
})

export const getApiV3HistoricalTradesHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    limit: v.optional(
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
    ),
    fromId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
  }),
  response: v.array(TradeSchema),
})

export const getApiV3AggTradesHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    fromId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    limit: v.optional(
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
    ),
  }),
  response: v.array(AggTradeSchema),
})

export const getApiV3KlinesHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    interval: v.pipe(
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
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    timeZone: v.optional(v.string()),
    limit: v.optional(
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
    ),
  }),
  response: v.array(
    v.pipe(
      v.array(
        v.union([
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
          v.string(),
        ]),
      ),
      v.metadata({
        examples: [
          [
            1499040000000,
            '0.01634790',
            '0.80000000',
            '0.01575800',
            '0.01577100',
            '148976.11427815',
            1499644799999,
            '2434.19055334',
            308,
            '1756.87402397',
            '28.46694368',
            '17928899.62484339',
          ],
        ],
      }),
    ),
  ),
})

export const getApiV3UiKlinesHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    interval: v.pipe(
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
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    timeZone: v.optional(v.string()),
    limit: v.optional(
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
    ),
  }),
  response: v.array(
    v.pipe(
      v.array(
        v.union([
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
          v.string(),
        ]),
      ),
      v.metadata({
        examples: [
          [
            1499040000000,
            '0.01634790',
            '0.80000000',
            '0.01575800',
            '0.01577100',
            '148976.11427815',
            1499644799999,
            '2434.19055334',
            308,
            '1756.87402397',
            '28.46694368',
            '0',
          ],
        ],
      }),
    ),
  ),
})

export const getApiV3AvgPriceHandler = defineHandler({
  query: v.object({ symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })) }),
  response: v.object({
    mins: v.pipe(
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
      v.description('Average price interval (in minutes)'),
      v.metadata({ examples: [5] }),
    ),
    price: v.pipe(
      v.string(),
      v.description('Average price'),
      v.metadata({ examples: ['9.35751834'] }),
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
      v.description('Last trade time'),
      v.metadata({ examples: [1694061154503] }),
    ),
  }),
})

export const getApiV3Ticker24hrHandler = defineHandler({
  query: v.partial(
    v.object({
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
      symbols: v.pipe(v.string(), v.metadata({ examples: ['["BTCUSDT","BNBBTC"]'] })),
      type: v.pipe(v.picklist(['FULL', 'MINI']), v.metadata({ examples: ['FULL'] })),
    }),
  ),
  response: v.union([TickerSchema, TickerListSchema]),
})

export const getApiV3TickerTradingDayHandler = defineHandler({
  query: v.partial(
    v.object({
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
      symbols: v.pipe(v.string(), v.metadata({ examples: ['["BTCUSDT","BNBBTC"]'] })),
      timeZone: v.string(),
      type: v.pipe(v.picklist(['FULL', 'MINI']), v.metadata({ examples: ['FULL'] })),
    }),
  ),
  response: v.union([DayTickerSchema, DayTickerListSchema]),
})

export const getApiV3TickerPriceHandler = defineHandler({
  query: v.partial(
    v.object({
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
      symbols: v.pipe(v.string(), v.metadata({ examples: ['["BTCUSDT","BNBBTC"]'] })),
    }),
  ),
  response: v.union([PriceTickerSchema, PriceTickerListSchema]),
})

export const getApiV3TickerBookTickerHandler = defineHandler({
  query: v.partial(
    v.object({
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
      symbols: v.pipe(v.string(), v.metadata({ examples: ['["BTCUSDT","BNBBTC"]'] })),
    }),
  ),
  response: v.union([BookTickerSchema, BookTickerListSchema]),
})

export const getApiV3TickerHandler = defineHandler({
  query: v.partial(
    v.object({
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
      symbols: v.pipe(v.string(), v.metadata({ examples: ['["BTCUSDT","BNBBTC"]'] })),
      windowSize: v.string(),
      type: v.string(),
    }),
  ),
  response: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBBTC'] })),
    priceChange: v.pipe(v.string(), v.metadata({ examples: ['-8.00000000'] })),
    priceChangePercent: v.pipe(v.string(), v.metadata({ examples: ['-88.889'] })),
    weightedAvgPrice: v.pipe(v.string(), v.metadata({ examples: ['2.60427807'] })),
    openPrice: v.pipe(v.string(), v.metadata({ examples: ['9.00000000'] })),
    highPrice: v.pipe(v.string(), v.metadata({ examples: ['9.00000000'] })),
    lowPrice: v.pipe(v.string(), v.metadata({ examples: ['1.00000000'] })),
    lastPrice: v.pipe(v.string(), v.metadata({ examples: ['1.00000000'] })),
    volume: v.pipe(v.string(), v.metadata({ examples: ['187.00000000'] })),
    quoteVolume: v.pipe(v.string(), v.metadata({ examples: ['487.00000000'] })),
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
      v.metadata({ examples: [1641859200000] }),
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
      v.metadata({ examples: [1642031999999] }),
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
      v.metadata({ examples: [0] }),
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
      v.metadata({ examples: [60] }),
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
      v.metadata({ examples: [61] }),
    ),
  }),
})

export const postApiV3OrderTestHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
    type: v.pipe(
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
    timeInForce: v.optional(
      v.pipe(v.picklist(['GTC', 'IOC', 'FOK']), v.metadata({ examples: ['GTC'] })),
    ),
    quantity: v.optional(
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
    ),
    quoteOrderQty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    price: v.optional(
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
    ),
    newClientOrderId: v.optional(v.string()),
    strategyId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    strategyType: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    stopPrice: v.optional(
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
    ),
    trailingDelta: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    icebergQty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    newOrderRespType: v.optional(v.picklist(['ACK', 'RESULT', 'FULL'])),
    recvWindow: v.optional(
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
    ),
    computeCommissionRates: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({}),
})

export const getApiV3OrderHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    orderId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    origClientOrderId: v.optional(v.string()),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: OrderDetailsSchema,
})

export const postApiV3OrderHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
    type: v.pipe(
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
    timeInForce: v.optional(
      v.pipe(v.picklist(['GTC', 'IOC', 'FOK']), v.metadata({ examples: ['GTC'] })),
    ),
    quantity: v.optional(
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
    ),
    quoteOrderQty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    price: v.optional(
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
    ),
    newClientOrderId: v.optional(v.string()),
    strategyId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    strategyType: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    stopPrice: v.optional(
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
    ),
    trailingDelta: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    icebergQty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    newOrderRespType: v.optional(v.picklist(['ACK', 'RESULT', 'FULL'])),
    selfTradePreventionMode: v.optional(
      v.pipe(
        v.picklist(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']),
        v.metadata({ examples: ['EXPIRE_TAKER'] }),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.union([OrderResponseAckSchema, OrderResponseResultSchema, OrderResponseFullSchema]),
})

export const deleteApiV3OrderHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    orderId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    origClientOrderId: v.optional(v.string()),
    newClientOrderId: v.optional(v.string()),
    cancelRestrictions: v.optional(
      v.pipe(
        v.picklist(['ONLY_NEW', 'ONLY_PARTIALLY_FILLED']),
        v.metadata({ examples: ['ONLY_NEW'] }),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: OrderSchema,
})

export const postApiV3OrderCancelReplaceHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
    type: v.pipe(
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
    cancelReplaceMode: v.pipe(v.string(), v.metadata({ examples: ['STOP_ON_FAILURE'] })),
    cancelRestrictions: v.optional(
      v.pipe(
        v.picklist(['ONLY_NEW', 'ONLY_PARTIALLY_FILLED']),
        v.metadata({ examples: ['ONLY_NEW'] }),
      ),
    ),
    timeInForce: v.optional(
      v.pipe(v.picklist(['GTC', 'IOC', 'FOK']), v.metadata({ examples: ['GTC'] })),
    ),
    quantity: v.optional(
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
    ),
    quoteOrderQty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    price: v.optional(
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
    ),
    cancelNewClientOrderId: v.optional(v.string()),
    cancelOrigClientOrderId: v.optional(v.string()),
    cancelOrderId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [12] }),
      ),
    ),
    newClientOrderId: v.optional(v.string()),
    strategyId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    strategyType: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    stopPrice: v.optional(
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
    ),
    trailingDelta: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    icebergQty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    newOrderRespType: v.optional(v.picklist(['ACK', 'RESULT', 'FULL'])),
    selfTradePreventionMode: v.optional(
      v.pipe(
        v.picklist(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']),
        v.metadata({ examples: ['EXPIRE_TAKER'] }),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    cancelResult: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
    newOrderResult: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
    cancelResponse: v.object({
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
      origClientOrderId: v.pipe(v.string(), v.metadata({ examples: ['DnLo3vTAQcjha43lAZhZ0y'] })),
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
        v.metadata({ examples: [9] }),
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
      clientOrderId: v.pipe(v.string(), v.metadata({ examples: ['osxN3JXAtJvKvCqGeMWMVR'] })),
      price: v.pipe(v.string(), v.metadata({ examples: ['0.01000000'] })),
      origQty: v.pipe(v.string(), v.metadata({ examples: ['0.000100'] })),
      executedQty: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
      cummulativeQuoteQty: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
      status: v.pipe(v.string(), v.metadata({ examples: ['CANCELED'] })),
      timeInForce: v.pipe(v.string(), v.metadata({ examples: ['GTC'] })),
      type: v.pipe(v.string(), v.metadata({ examples: ['LIMIT'] })),
      side: v.pipe(v.string(), v.metadata({ examples: ['SELL'] })),
      selfTradePreventionMode: v.pipe(v.string(), v.metadata({ examples: ['NONE'] })),
      transactTime: v.optional(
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
          v.metadata({ examples: [1507725176595] }),
        ),
      ),
    }),
    newOrderResponse: v.object({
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
        v.metadata({ examples: [10] }),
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
      clientOrderId: v.pipe(v.string(), v.metadata({ examples: ['wOceeeOzNORyLiQfw7jd8S'] })),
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
        v.metadata({ examples: [1652928801803] }),
      ),
      price: v.pipe(v.string(), v.metadata({ examples: ['0.02000000'] })),
      origQty: v.pipe(v.string(), v.metadata({ examples: ['0.040000'] })),
      executedQty: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
      cummulativeQuoteQty: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
      status: v.pipe(v.string(), v.metadata({ examples: ['NEW'] })),
      timeInForce: v.pipe(v.string(), v.metadata({ examples: ['GTC'] })),
      type: v.pipe(v.string(), v.metadata({ examples: ['LIMIT'] })),
      side: v.pipe(v.string(), v.metadata({ examples: ['BUY'] })),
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
        v.metadata({ examples: [1669277163808] }),
      ),
      fills: v.pipe(v.array(v.string()), v.maxLength(0)),
      selfTradePreventionMode: v.pipe(v.string(), v.metadata({ examples: ['NONE'] })),
    }),
  }),
})

export const getApiV3OpenOrdersHandler = defineHandler({
  query: v.object({
    symbol: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] }))),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(OrderDetailsSchema),
})

export const deleteApiV3OpenOrdersHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(v.union([OrderSchema, OcoOrderSchema])),
})

export const getApiV3AllOrdersHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    orderId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    limit: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(OrderDetailsSchema),
})

export const postApiV3OrderListOcoHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    listClientOrderId: v.optional(v.string()),
    side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
    quantity: v.pipe(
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
    aboveType: v.string(),
    aboveClientOrderId: v.optional(v.string()),
    aboveIcebergQty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    abovePrice: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    aboveStopPrice: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    aboveTrailingDelta: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    aboveTimeInForce: v.optional(
      v.pipe(v.picklist(['GTC', 'IOC', 'FOK']), v.metadata({ examples: ['GTC'] })),
    ),
    aboveStrategyId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    aboveStrategyType: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    belowType: v.string(),
    belowClientOrderId: v.optional(v.string()),
    belowIcebergQty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    belowPrice: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    belowStopPrice: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    belowTrailingDelta: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    belowTimeInForce: v.optional(
      v.pipe(v.picklist(['GTC', 'IOC', 'FOK']), v.metadata({ examples: ['GTC'] })),
    ),
    belowStrategyId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    belowStrategyType: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    newOrderRespType: v.optional(v.picklist(['ACK', 'RESULT', 'FULL'])),
    selfTradePreventionMode: v.optional(
      v.pipe(
        v.picklist(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']),
        v.metadata({ examples: ['EXPIRE_TAKER'] }),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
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
      v.metadata({ examples: [1] }),
    ),
    contingencyType: v.pipe(v.string(), v.metadata({ examples: ['OCO'] })),
    listStatusType: v.pipe(v.string(), v.metadata({ examples: ['EXEC_STARTED'] })),
    listOrderStatus: v.pipe(v.string(), v.metadata({ examples: ['EXECUTING'] })),
    listClientOrderId: v.pipe(v.string(), v.metadata({ examples: ['lH1YDkuQKWiXVXHPSKYEIp'] })),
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
      v.metadata({ examples: [1710485608839] }),
    ),
    symbol: v.pipe(v.string(), v.metadata({ examples: ['LTCBTC'] })),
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
              { symbol: 'LTCBTC', orderId: 10, clientOrderId: '44nZvqpemY7sVYgPYbvPih' },
              { symbol: 'LTCBTC', orderId: 11, clientOrderId: 'NuMp0nVYnciDiFmVqfpBqK' },
            ],
          ],
        }),
      ),
    ),
    orderReports: v.pipe(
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
          price: v.string(),
          origQty: v.string(),
          executedQty: v.string(),
          cummulativeQuoteQty: v.string(),
          status: v.string(),
          timeInForce: v.string(),
          type: v.string(),
          side: v.string(),
          stopPrice: v.string(),
          workingTime: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          selfTradePreventionMode: v.string(),
        }),
      ),
      v.metadata({
        examples: [
          [
            {
              symbol: 'LTCBTC',
              orderId: 10,
              orderListId: 1,
              clientOrderId: '44nZvqpemY7sVYgPYbvPih',
              transactTime: 1710485608839,
              price: '1.000000',
              origQty: '5.00000000',
              executedQty: '0.000000',
              cummulativeQuoteQty: '0.000000',
              status: 'NEW',
              timeInForce: 'GTC',
              type: 'STOP_LOSS_LIMIT',
              side: 'SELL',
              stopPrice: '1.00000000',
              workingTime: -1,
              icebergQty: '1.00000000',
              selfTradePreventionMode: 'NONE',
            },
            {
              symbol: 'LTCBTC',
              orderId: 11,
              orderListId: 1,
              clientOrderId: 'NuMp0nVYnciDiFmVqfpBqK',
              transactTime: 1710485608839,
              price: '3.00000000',
              origQty: '5.00000000',
              executedQty: '0.000000',
              cummulativeQuoteQty: '0.000000',
              status: 'NEW',
              timeInForce: 'GTC',
              type: 'LIMIT_MAKER',
              side: 'SELL',
              workingTime: 1710485608839,
              selfTradePreventionMode: 'NONE',
            },
          ],
        ],
      }),
    ),
  }),
})

export const postApiV3OrderListOtoHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    listClientOrderId: v.optional(v.string()),
    newOrderRespType: v.optional(v.picklist(['ACK', 'RESULT', 'FULL'])),
    selfTradePreventionMode: v.optional(
      v.pipe(
        v.picklist(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']),
        v.metadata({ examples: ['EXPIRE_TAKER'] }),
      ),
    ),
    workingType: v.picklist(['LIMIT', 'LIMIT_MAKER']),
    workingSide: v.picklist(['BUY', 'SELL']),
    workingClientOrderId: v.optional(v.string()),
    workingPrice: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    workingQuantity: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    workingIcebergQty: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    workingTimeInForce: v.optional(v.picklist(['GTC', 'IOC', 'FOK'])),
    workingStrategyId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    workingStrategyType: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    pendingType: v.picklist([
      'LIMIT',
      'MARKET',
      'STOP_LOSS',
      'STOP_LOSS_LIMIT',
      'TAKE_PROFIT',
      'TAKE_PROFIT_LIMIT',
      'LIMIT_MAKER',
    ]),
    pendingSide: v.picklist(['BUY', 'SELL']),
    pendingClientOrderId: v.optional(v.string()),
    pendingPrice: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    pendingStopPrice: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    pendingTrailingDelta: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    pendingQuantity: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    pendingIcebergQty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    pendingTimeInForce: v.optional(v.picklist(['GTC', 'IOC', 'FOK'])),
    pendingStrategyId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    pendingStrategyType: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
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
    contingencyType: v.pipe(v.string(), v.metadata({ examples: ['OTO'] })),
    listStatusType: v.pipe(v.string(), v.metadata({ examples: ['EXEC_STARTED'] })),
    listOrderStatus: v.pipe(v.string(), v.metadata({ examples: ['EXECUTING'] })),
    listClientOrderId: v.pipe(v.string(), v.metadata({ examples: ['yl2ERtcar1o25zcWtqVBTC'] })),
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
      v.metadata({ examples: [1712289389158] }),
    ),
    symbol: v.pipe(v.string(), v.metadata({ examples: ['LTCBTC'] })),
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
              { symbol: 'LTCBTC', orderId: 4, clientOrderId: 'Bq17mn9fP6vyCn75Jw1xya' },
              { symbol: 'LTCBTC', orderId: 5, clientOrderId: 'arLFo0zGJVDE69cvGBaU0d' },
            ],
          ],
        }),
      ),
    ),
    orderReports: v.array(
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
          price: v.string(),
          origQty: v.string(),
          executedQty: v.string(),
          cummulativeQuoteQty: v.string(),
          status: v.string(),
          timeInForce: v.string(),
          type: v.string(),
          side: v.string(),
          workingTime: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          selfTradePreventionMode: v.string(),
        }),
        v.metadata({
          examples: [
            [
              {
                symbol: 'LTCBTC',
                orderId: 4,
                orderListId: 0,
                clientOrderId: 'Bq17mn9fP6vyCn75Jw1xya',
                transactTime: 1712289389158,
                price: '1.000000',
                origQty: '1.00000000',
                executedQty: '0.00000000',
                cummulativeQuoteQty: '0.00000000',
                status: 'NEW',
                timeInForce: 'GTC',
                type: 'LIMIT',
                side: 'SELL',
                workingTime: 1712289389158,
                selfTradePreventionMode: 'NONE',
              },
              {
                symbol: 'LTCBTC',
                orderId: 5,
                orderListId: 0,
                clientOrderId: 'arLFo0zGJVDE69cvGBaU0d',
                transactTime: 1712289389158,
                price: '0.00000000',
                origQty: '5.00000000',
                executedQty: '0.00000000',
                cummulativeQuoteQty: '0.00000000',
                status: 'PENDING_NEW',
                timeInForce: 'GTC',
                type: 'MARKET',
                side: 'BUY',
                workingTime: -1,
                selfTradePreventionMode: 'NONE',
              },
            ],
          ],
        }),
      ),
    ),
  }),
})

export const postApiV3OrderListOtocoHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    listClientOrderId: v.optional(v.string()),
    newOrderRespType: v.optional(v.picklist(['ACK', 'RESULT', 'FULL'])),
    selfTradePreventionMode: v.optional(
      v.pipe(
        v.picklist(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']),
        v.metadata({ examples: ['EXPIRE_TAKER'] }),
      ),
    ),
    workingType: v.picklist(['LIMIT', 'LIMIT_MAKER']),
    workingSide: v.picklist(['BUY', 'SELL']),
    workingClientOrderId: v.optional(v.string()),
    workingPrice: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    workingQuantity: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    workingIcebergQty: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    workingTimeInForce: v.optional(v.picklist(['GTC', 'IOC', 'FOK'])),
    workingStrategyId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    workingStrategyType: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    pendingSide: v.picklist(['BUY', 'SELL']),
    pendingQuantity: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    pendingAboveType: v.picklist(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT']),
    pendingAboveClientOrderId: v.optional(v.string()),
    pendingAbovePrice: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    pendingAboveStopPrice: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    pendingAboveTrailingDelta: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    pendingAboveIcebergQty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    pendingAboveTimeInForce: v.optional(v.picklist(['GTC', 'IOC', 'FOK'])),
    pendingAboveStrategyId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    pendingAboveStrategyType: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    pendingBelowType: v.optional(v.picklist(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT'])),
    pendingBelowClientOrderId: v.optional(v.string()),
    pendingBelowPrice: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    pendingBelowStopPrice: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    pendingBelowTrailingDelta: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    pendingBelowIcebergQty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    pendingBelowTimeInForce: v.optional(v.picklist(['GTC', 'IOC', 'FOK'])),
    pendingBelowStrategyId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    pendingBelowStrategyType: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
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
      v.metadata({ examples: [1] }),
    ),
    contingencyType: v.pipe(v.string(), v.metadata({ examples: ['OTOCO'] })),
    listStatusType: v.pipe(v.string(), v.metadata({ examples: ['EXEC_STARTED'] })),
    listOrderStatus: v.pipe(v.string(), v.metadata({ examples: ['EXECUTING'] })),
    listClientOrderId: v.pipe(v.string(), v.metadata({ examples: ['RumwQpBaDctlUu5jyG5rs0'] })),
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
      v.metadata({ examples: [1712291372842] }),
    ),
    symbol: v.pipe(v.string(), v.metadata({ examples: ['LTCBTC'] })),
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
              { symbol: 'LTCBTC', orderId: 6, clientOrderId: 'fM9Y4m23IFJVCQmIrlUmMK' },
              { symbol: 'LTCBTC', orderId: 7, clientOrderId: '6pcQbFIzTXGZQ1e2MkGDq4' },
              { symbol: 'LTCBTC', orderId: 8, clientOrderId: 'r4JMv9cwAYYUwwBZfbussx' },
            ],
          ],
        }),
      ),
    ),
    orderReports: v.array(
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
          price: v.string(),
          origQty: v.string(),
          executedQty: v.string(),
          cummulativeQuoteQty: v.string(),
          status: v.string(),
          timeInForce: v.string(),
          type: v.string(),
          side: v.string(),
          workingTime: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          selfTradePreventionMode: v.string(),
        }),
        v.metadata({
          examples: [
            [
              {
                symbol: 'LTCBTC',
                orderId: 6,
                orderListId: 1,
                clientOrderId: 'fM9Y4m23IFJVCQmIrlUmMK',
                transactTime: 1712291372842,
                price: '1.000000',
                origQty: '1.00000000',
                executedQty: '0.00000000',
                cummulativeQuoteQty: '0.00000000',
                status: 'NEW',
                timeInForce: 'GTC',
                type: 'LIMIT',
                side: 'SELL',
                workingTime: 1712291372842,
                selfTradePreventionMode: 'NONE',
              },
              {
                symbol: 'LTCBTC',
                orderId: 7,
                orderListId: 1,
                clientOrderId: '6pcQbFIzTXGZQ1e2MkGDq4',
                transactTime: 1712291372842,
                price: '1.00000000',
                origQty: '5.00000000',
                executedQty: '0.00000000',
                cummulativeQuoteQty: '0.00000000',
                status: 'PENDING_NEW',
                timeInForce: 'IOC',
                type: 'STOP_LOSS_LIMIT',
                side: 'BUY',
                stopPrice: '6.00000000',
                workingTime: -1,
                selfTradePreventionMode: 'NONE',
              },
              {
                symbol: 'LTCBTC',
                orderId: 8,
                orderListId: 1,
                clientOrderId: 'r4JMv9cwAYYUwwBZfbussx',
                transactTime: 1712291372842,
                price: '3.00000000',
                origQty: '5.00000000',
                executedQty: '0.00000000',
                cummulativeQuoteQty: '0.00000000',
                status: 'PENDING_NEW',
                timeInForce: 'GTC',
                type: 'LIMIT_MAKER',
                side: 'BUY',
                workingTime: -1,
                selfTradePreventionMode: 'NONE',
              },
            ],
          ],
        }),
      ),
    ),
  }),
})

export const getApiV3OrderListHandler = defineHandler({
  query: v.object({
    orderListId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    origClientOrderId: v.optional(v.string()),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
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
      v.metadata({ examples: [27] }),
    ),
    contingencyType: v.pipe(v.string(), v.metadata({ examples: ['OCO'] })),
    listStatusType: v.pipe(v.string(), v.metadata({ examples: ['EXEC_STARTED'] })),
    listOrderStatus: v.pipe(v.string(), v.metadata({ examples: ['EXECUTING'] })),
    listClientOrderId: v.pipe(v.string(), v.metadata({ examples: ['h2USkA5YQpaXHPIrkd96xE'] })),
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
      v.metadata({ examples: [1565245656253] }),
    ),
    symbol: v.pipe(v.string(), v.metadata({ examples: ['LTCBTC'] })),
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
              { symbol: 'LTCBTC', orderId: 4, clientOrderId: 'qD1gy3kc3Gx0rihm9Y3xwS' },
              { symbol: 'LTCBTC', orderId: 5, clientOrderId: 'ARzZ9I00CPM8i3NhmU9Ega' },
            ],
          ],
        }),
      ),
    ),
  }),
})

export const deleteApiV3OrderListHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    orderListId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    listClientOrderId: v.optional(v.string()),
    newClientOrderId: v.optional(v.string()),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: OcoOrderSchema,
})

export const getApiV3AllOrderListHandler = defineHandler({
  query: v.object({
    fromId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    limit: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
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
        v.metadata({ examples: [29] }),
      ),
      contingencyType: v.pipe(v.string(), v.metadata({ examples: ['OCO'] })),
      listStatusType: v.pipe(v.string(), v.metadata({ examples: ['EXEC_STARTED'] })),
      listOrderStatus: v.pipe(v.string(), v.metadata({ examples: ['EXECUTING'] })),
      listClientOrderId: v.pipe(v.string(), v.metadata({ examples: ['amEEAXryFzFwYF1FeRpUoZ'] })),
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
        v.metadata({ examples: [1565245913483] }),
      ),
      symbol: v.pipe(v.string(), v.metadata({ examples: ['LTCBTC'] })),
      isIsolated: v.boolean(),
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
                { symbol: 'LTCBTC', orderId: 4, clientOrderId: 'oD7aesZqjEGlZrbtRpy5zB' },
                { symbol: 'LTCBTC', orderId: 5, clientOrderId: 'Jr1h6xirOxgeJOUuYQS7V3' },
              ],
            ],
          }),
        ),
      ),
    }),
  ),
})

export const getApiV3OpenOrderListHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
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
        v.metadata({ examples: [31] }),
      ),
      contingencyType: v.pipe(v.string(), v.metadata({ examples: ['OCO'] })),
      listStatusType: v.pipe(v.string(), v.metadata({ examples: ['EXEC_STARTED'] })),
      listOrderStatus: v.pipe(v.string(), v.metadata({ examples: ['EXECUTING'] })),
      listClientOrderId: v.pipe(v.string(), v.metadata({ examples: ['wuB13fmulKj3YjdqWEcsnp'] })),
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
        v.metadata({ examples: [1565246080644] }),
      ),
      symbol: v.pipe(v.string(), v.metadata({ examples: ['LTCBTC'] })),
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
                { symbol: 'LTCBTC', orderId: 4, clientOrderId: 'r3EH2N76dHfLoSZWIUw1bT' },
                { symbol: 'LTCBTC', orderId: 5, clientOrderId: 'Cv1SnyPD3qhqpbjpYEHbd2' },
              ],
            ],
          }),
        ),
      ),
    }),
  ),
})

export const postApiV3SorOrderHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
    type: v.pipe(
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
    timeInForce: v.optional(
      v.pipe(v.picklist(['GTC', 'IOC', 'FOK']), v.metadata({ examples: ['GTC'] })),
    ),
    quantity: v.pipe(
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
    price: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    newClientOrderId: v.optional(v.string()),
    strategyId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    strategyType: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    icebergQty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    newOrderRespType: v.optional(v.picklist(['ACK', 'RESULT', 'FULL'])),
    selfTradePreventionMode: v.optional(
      v.pipe(
        v.picklist(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']),
        v.metadata({ examples: ['EXPIRE_TAKER'] }),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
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
      v.metadata({ examples: [2] }),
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
    clientOrderId: v.pipe(v.string(), v.metadata({ examples: ['sBI1KM6nNtOfj5tccZSKly'] })),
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
      v.metadata({ examples: [1689149087774] }),
    ),
    price: v.pipe(v.string(), v.metadata({ examples: ['31000.00000000'] })),
    origQty: v.pipe(v.string(), v.metadata({ examples: ['0.50000000'] })),
    executedQty: v.pipe(v.string(), v.metadata({ examples: ['0.50000000'] })),
    cummulativeQuoteQty: v.pipe(v.string(), v.metadata({ examples: ['14000.00000000'] })),
    status: v.pipe(v.string(), v.metadata({ examples: ['FILLED'] })),
    timeInForce: v.pipe(v.string(), v.metadata({ examples: ['GTC'] })),
    type: v.pipe(v.string(), v.metadata({ examples: ['LIMIT'] })),
    side: v.pipe(v.string(), v.metadata({ examples: ['BUY'] })),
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
      v.metadata({ examples: [1689149087774] }),
    ),
    fills: v.array(
      v.object({
        matchType: v.pipe(v.string(), v.metadata({ examples: ['ONE_PARTY_TRADE_REPORT'] })),
        price: v.pipe(v.string(), v.metadata({ examples: ['28000.00000000'] })),
        qty: v.pipe(v.string(), v.metadata({ examples: ['0.50000000'] })),
        commission: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
        commissionAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        tradeId: v.pipe(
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
        allocId: v.pipe(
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
      }),
    ),
    workingFloor: v.pipe(v.string(), v.metadata({ examples: ['SOR'] })),
    selfTradePreventionMode: v.pipe(v.string(), v.metadata({ examples: ['NONE'] })),
    usedSor: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  }),
})

export const postApiV3SorOrderTestHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
    type: v.pipe(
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
    timeInForce: v.optional(
      v.pipe(v.picklist(['GTC', 'IOC', 'FOK']), v.metadata({ examples: ['GTC'] })),
    ),
    quantity: v.pipe(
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
    price: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    newClientOrderId: v.optional(v.string()),
    strategyId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    strategyType: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    icebergQty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    newOrderRespType: v.optional(v.picklist(['ACK', 'RESULT', 'FULL'])),
    selfTradePreventionMode: v.optional(
      v.pipe(
        v.picklist(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']),
        v.metadata({ examples: ['EXPIRE_TAKER'] }),
      ),
    ),
    computeCommissionRates: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({}),
})

export const getApiV3AccountHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: AccountSchema,
})

export const getApiV3MyTradesHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    orderId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    fromId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    limit: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(MyTradeSchema),
})

export const getApiV3RateLimitOrderHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.pipe(
    v.array(
      v.object({
        rateLimitType: v.string(),
        interval: v.string(),
        intervalNum: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        limit: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        count: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    ),
    v.metadata({
      examples: [
        [
          { rateLimitType: 'ORDERS', interval: 'SECOND', intervalNum: 10, limit: 10000, count: 0 },
          { rateLimitType: 'ORDERS', interval: 'DAY', intervalNum: 1, limit: 20000, count: 0 },
        ],
      ],
    }),
  ),
})

export const getApiV3MyPreventedMatchesHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    preventedMatchId: v.optional(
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
    ),
    orderId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    fromPreventedMatchId: v.optional(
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
    ),
    limit: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
      preventedMatchId: v.pipe(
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
      takerOrderId: v.pipe(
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
        v.metadata({ examples: [5] }),
      ),
      makerOrderId: v.pipe(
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
        v.metadata({ examples: [3] }),
      ),
      tradeGroupId: v.pipe(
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
      selfTradePreventionMode: v.pipe(v.string(), v.metadata({ examples: ['EXPIRE_MAKER'] })),
      price: v.pipe(v.string(), v.metadata({ examples: ['1.100000'] })),
      makerPreventedQuantity: v.pipe(v.string(), v.metadata({ examples: ['1.300000'] })),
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
        v.metadata({ examples: [1669101687094] }),
      ),
    }),
  ),
})

export const getApiV3MyAllocationsHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    fromAllocationId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    limit: v.optional(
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
    ),
    orderId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
      allocationId: v.pipe(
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
      allocationType: v.pipe(v.string(), v.metadata({ examples: ['SOR'] })),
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
        v.metadata({ examples: [-1] }),
      ),
      price: v.pipe(v.string(), v.metadata({ examples: ['1.00000000'] })),
      qty: v.pipe(v.string(), v.metadata({ examples: ['5.00000000'] })),
      quoteQty: v.pipe(v.string(), v.metadata({ examples: ['5.00000000'] })),
      commission: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
      commissionAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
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
        v.metadata({ examples: [1687506878118] }),
      ),
      isBuyer: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      isMaker: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      isAllocator: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    }),
  ),
})

export const getApiV3AccountCommissionHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
    standardCommission: v.pipe(
      v.object({
        maker: v.pipe(v.string(), v.metadata({ examples: ['0.00000010'] })),
        taker: v.pipe(v.string(), v.metadata({ examples: ['0.00000020'] })),
        buyer: v.pipe(v.string(), v.metadata({ examples: ['0.00000030'] })),
        seller: v.pipe(v.string(), v.metadata({ examples: ['0.00000040'] })),
      }),
      v.description('Standard commission rates on trades from the order.'),
    ),
    taxCommission: v.pipe(
      v.object({
        maker: v.pipe(v.string(), v.metadata({ examples: ['0.00000112'] })),
        taker: v.pipe(v.string(), v.metadata({ examples: ['0.00000114'] })),
        buyer: v.pipe(v.string(), v.metadata({ examples: ['0.00000118'] })),
        seller: v.pipe(v.string(), v.metadata({ examples: ['0.00000116'] })),
      }),
      v.description('Tax commission rates for trades from the order.'),
    ),
    discount: v.pipe(
      v.partial(
        v.object({
          enabledForAccount: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          enabledForSymbol: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          discountAsset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
          discount: v.pipe(
            v.string(),
            v.description(
              'Standard commission is reduced by this rate when paying commission in BNB.',
            ),
            v.metadata({ examples: ['0.25000000'] }),
          ),
        }),
      ),
      v.description('Discount commission when paying in BNB.'),
    ),
  }),
})

export const putApiV3UserDataStreamHandler = defineHandler({
  query: v.partial(
    v.object({
      listenKey: v.pipe(
        v.string(),
        v.metadata({
          examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'],
        }),
      ),
    }),
  ),
  response: v.object({}),
})

export const postApiV3UserDataStreamHandler = defineHandler({
  response: v.object({
    listenKey: v.pipe(
      v.string(),
      v.metadata({
        examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'],
      }),
    ),
  }),
})

export const deleteApiV3UserDataStreamHandler = defineHandler({
  query: v.partial(
    v.object({
      listenKey: v.pipe(
        v.string(),
        v.metadata({
          examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'],
        }),
      ),
    }),
  ),
  response: v.object({}),
})

export const getSapiV1MarginBorrowRepayHandler = defineHandler({
  query: v.object({
    asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
    isolatedSymbol: v.optional(v.string()),
    txId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    current: v.optional(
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
    ),
    size: v.optional(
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
    ),
    type: v.string(),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.pipe(
    v.object({
      rows: v.array(
        v.object({
          isolatedSymbol: v.optional(
            v.pipe(
              v.string(),
              v.description('Isolated symbol, will not be returned for crossed margin'),
            ),
          ),
          amount: v.optional(v.pipe(v.string(), v.description('Total amount borrowed/repaid'))),
          asset: v.string(),
          interest: v.optional(v.pipe(v.string(), v.description('Interest repaid'))),
          principal: v.pipe(v.string(), v.description('Principal repaid')),
          status: v.pipe(
            v.string(),
            v.description(
              'one of PENDING (pending execution), CONFIRMED (successfully execution), FAILED (execution failed, nothing happened to your account)',
            ),
          ),
          timestamp: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          txId: v.pipe(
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
      total: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
    v.metadata({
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
})

export const postSapiV1MarginBorrowRepayHandler = defineHandler({
  query: v.object({
    asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
    isIsolated: v.string(),
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    amount: v.pipe(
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
    type: v.string(),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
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
      v.metadata({ examples: [100000001] }),
    ),
  }),
})

export const getSapiV1MarginTransferHandler = defineHandler({
  query: v.object({
    asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
    type: v.optional(v.picklist(['ROLL_IN', 'ROLL_OUT'])),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    current: v.optional(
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
    ),
    size: v.optional(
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
    ),
    isolatedSymbol: v.optional(v.string()),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.pipe(
    v.object({
      rows: v.array(
        v.object({
          amount: v.string(),
          asset: v.string(),
          status: v.string(),
          timestamp: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          txId: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          type: v.string(),
        }),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [3] }),
      ),
    }),
    v.metadata({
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
})

export const getSapiV1MarginAllAssetsHandler = defineHandler({
  query: v.object({ asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })) }),
  response: v.array(
    v.object({
      assetFullName: v.pipe(v.string(), v.metadata({ examples: ['Binance coin'] })),
      assetName: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
      isBorrowable: v.boolean(),
      isMortgageable: v.boolean(),
      userMinBorrow: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
      userMinRepay: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
    }),
  ),
})

export const getSapiV1MarginAllPairsHandler = defineHandler({
  query: v.object({ symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })) }),
  response: v.array(
    v.object({
      base: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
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
        v.metadata({ examples: [351637150141315840] }),
      ),
      isBuyAllowed: v.boolean(),
      isMarginTrade: v.boolean(),
      isSellAllowed: v.boolean(),
      quote: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBBTC'] })),
    }),
  ),
})

export const getSapiV1MarginPriceIndexHandler = defineHandler({
  query: v.object({ symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })) }),
  response: v.object({
    calcTime: v.pipe(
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
      v.metadata({ examples: [1562046418000] }),
    ),
    price: v.pipe(v.string(), v.metadata({ examples: ['0.00333930'] })),
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBBTC'] })),
  }),
})

export const getSapiV1MarginOrderHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
    orderId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    origClientOrderId: v.optional(v.string()),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: MarginOrderDetailSchema,
})

export const postSapiV1MarginOrderHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
    side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
    type: v.pipe(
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
    quantity: v.pipe(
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
    quoteOrderQty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    price: v.optional(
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
    ),
    stopPrice: v.optional(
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
    ),
    newClientOrderId: v.optional(v.string()),
    icebergQty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    newOrderRespType: v.optional(v.picklist(['ACK', 'RESULT', 'FULL'])),
    sideEffectType: v.optional(v.picklist(['NO_SIDE_EFFECT', 'MARGIN_BUY', 'AUTO_REPAY'])),
    timeInForce: v.optional(
      v.pipe(v.picklist(['GTC', 'IOC', 'FOK']), v.metadata({ examples: ['GTC'] })),
    ),
    autoRepayAtCancel: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      v.metadata({ examples: [true] }),
    ),
    selfTradePreventionMode: v.optional(
      v.pipe(
        v.picklist(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']),
        v.metadata({ examples: ['EXPIRE_TAKER'] }),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.union([
    MarginOrderResponseAckSchema,
    MarginOrderResponseResultSchema,
    MarginOrderResponseFullSchema,
  ]),
})

export const deleteSapiV1MarginOrderHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
    orderId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    origClientOrderId: v.optional(v.string()),
    newClientOrderId: v.optional(v.string()),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: MarginOrderSchema,
})

export const getSapiV1MarginInterestHistoryHandler = defineHandler({
  query: v.object({
    asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
    isolatedSymbol: v.optional(v.string()),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    current: v.optional(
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
    ),
    size: v.optional(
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
    ),
    archived: v.optional(v.string()),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    rows: v.array(
      v.object({
        isolatedSymbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
        asset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        interest: v.pipe(v.string(), v.metadata({ examples: ['0.01866667'] })),
        interestAccuredTime: v.pipe(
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
          v.metadata({ examples: [1566813600] }),
        ),
        interestRate: v.pipe(v.string(), v.metadata({ examples: ['0.01600000'] })),
        principal: v.pipe(v.string(), v.metadata({ examples: ['36.22000000'] })),
        type: v.pipe(v.string(), v.metadata({ examples: ['ON_BORROW'] })),
      }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
  }),
})

export const getSapiV1MarginForceLiquidationRecHandler = defineHandler({
  query: v.object({
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    isolatedSymbol: v.optional(v.string()),
    current: v.optional(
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
    ),
    size: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.pipe(
    v.object({
      rows: v.array(
        v.object({
          avgPrice: v.string(),
          executedQty: v.string(),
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
          price: v.string(),
          qty: v.string(),
          side: v.string(),
          symbol: v.string(),
          timeInForce: v.string(),
          isIsolated: v.boolean(),
          updatedTime: v.pipe(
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
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
    }),
    v.metadata({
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
})

export const getSapiV1MarginAccountHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    created: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    borrowEnabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    marginLevel: v.pipe(v.string(), v.metadata({ examples: ['11.64405625'] })),
    collateralMarginLevel: v.pipe(v.string(), v.metadata({ examples: ['3.2'] })),
    totalAssetOfBtc: v.pipe(v.string(), v.metadata({ examples: ['6.82728457'] })),
    totalLiabilityOfBtc: v.pipe(v.string(), v.metadata({ examples: ['0.58633215'] })),
    totalNetAssetOfBtc: v.pipe(v.string(), v.metadata({ examples: ['6.24095242'] })),
    TotalCollateralValueInUSDT: v.pipe(v.string(), v.metadata({ examples: ['5.82728457'] })),
    tradeEnabled: v.boolean(),
    transferInEnabled: v.boolean(),
    transferOutEnabled: v.boolean(),
    accountType: v.pipe(v.string(), v.metadata({ examples: ['MARGIN_1'] })),
    userAssets: v.array(
      v.object({
        asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        borrowed: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
        free: v.pipe(v.string(), v.metadata({ examples: ['0.00499500'] })),
        interest: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
        locked: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
        netAsset: v.pipe(v.string(), v.metadata({ examples: ['0.00499500'] })),
      }),
    ),
  }),
})

export const getSapiV1MarginOpenOrdersHandler = defineHandler({
  query: v.object({
    symbol: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] }))),
    isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(MarginOrderDetailSchema),
})

export const deleteSapiV1MarginOpenOrdersHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(v.union([CanceledMarginOrderDetailSchema, MarginOcoOrderSchema])),
})

export const getSapiV1MarginAllOrdersHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
    orderId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    limit: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(MarginOrderDetailSchema),
})

export const postSapiV1MarginOrderOcoHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
    listClientOrderId: v.optional(v.string()),
    side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
    quantity: v.pipe(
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
    limitClientOrderId: v.optional(v.string()),
    price: v.pipe(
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
    limitIcebergQty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    stopClientOrderId: v.optional(v.string()),
    stopPrice: v.pipe(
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
    stopLimitPrice: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    stopIcebergQty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    stopLimitTimeInForce: v.optional(v.picklist(['GTC', 'FOK', 'IOC'])),
    newOrderRespType: v.optional(v.picklist(['ACK', 'RESULT', 'FULL'])),
    sideEffectType: v.optional(v.picklist(['NO_SIDE_EFFECT', 'MARGIN_BUY', 'AUTO_REPAY'])),
    selfTradePreventionMode: v.optional(
      v.pipe(
        v.picklist(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']),
        v.metadata({ examples: ['EXPIRE_TAKER'] }),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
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
    listStatusType: v.pipe(v.string(), v.metadata({ examples: ['EXEC_STARTED'] })),
    listOrderStatus: v.pipe(v.string(), v.metadata({ examples: ['EXECUTING'] })),
    listClientOrderId: v.pipe(v.string(), v.metadata({ examples: ['JYVpp3F0f5CAG15DhtrqLp'] })),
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
      v.metadata({ examples: [1563417480525] }),
    ),
    symbol: v.pipe(v.string(), v.metadata({ examples: ['LTCBTC'] })),
    marginBuyBorrowAmount: v.pipe(
      v.string(),
      v.description('will not return if no margin trade happens'),
      v.metadata({ examples: ['5'] }),
    ),
    marginBuyBorrowAsset: v.pipe(
      v.string(),
      v.description('will not return if no margin trade happens'),
      v.metadata({ examples: ['BTC'] }),
    ),
    isIsolated: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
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
            { symbol: 'LTCBTC', orderId: 2, clientOrderId: 'Kk7sqHb9J6mJWTMDVW7Vos' },
            { symbol: 'LTCBTC', orderId: 3, clientOrderId: 'xTXKaGYd4bluPVp78IVRvl' },
          ],
        ],
      }),
    ),
    orderReports: v.pipe(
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
      ),
      v.metadata({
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
    ),
  }),
})

export const getSapiV1MarginOrderListHandler = defineHandler({
  query: v.object({
    isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
    symbol: v.optional(v.string()),
    orderListId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    origClientOrderId: v.optional(v.string()),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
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
      v.metadata({ examples: [27] }),
    ),
    contingencyType: v.pipe(v.string(), v.metadata({ examples: ['OCO'] })),
    listStatusType: v.pipe(v.string(), v.metadata({ examples: ['EXEC_STARTED'] })),
    listOrderStatus: v.pipe(v.string(), v.metadata({ examples: ['EXECUTING'] })),
    listClientOrderId: v.pipe(v.string(), v.metadata({ examples: ['h2USkA5YQpaXHPIrkd96xE'] })),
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
      v.metadata({ examples: [1565245656253] }),
    ),
    symbol: v.pipe(v.string(), v.metadata({ examples: ['LTCBTC'] })),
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
              { symbol: 'LTCBTC', orderId: 4, clientOrderId: 'qD1gy3kc3Gx0rihm9Y3xwS' },
              { symbol: 'LTCBTC', orderId: 5, clientOrderId: 'ARzZ9I00CPM8i3NhmU9Ega' },
            ],
          ],
        }),
      ),
    ),
  }),
})

export const deleteSapiV1MarginOrderListHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
    orderListId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    listClientOrderId: v.optional(v.string()),
    newClientOrderId: v.optional(v.string()),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: MarginOcoOrderSchema,
})

export const getSapiV1MarginAllOrderListHandler = defineHandler({
  query: v.object({
    isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
    symbol: v.optional(v.string()),
    fromId: v.optional(v.string()),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    limit: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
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
        v.metadata({ examples: [29] }),
      ),
      contingencyType: v.pipe(v.string(), v.metadata({ examples: ['OCO'] })),
      listStatusType: v.pipe(v.string(), v.metadata({ examples: ['EXEC_STARTED'] })),
      listOrderStatus: v.pipe(v.string(), v.metadata({ examples: ['EXECUTING'] })),
      listClientOrderId: v.pipe(v.string(), v.metadata({ examples: ['amEEAXryFzFwYF1FeRpUoZ'] })),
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
        v.metadata({ examples: [1565245913483] }),
      ),
      symbol: v.pipe(v.string(), v.metadata({ examples: ['LTCBTC'] })),
      isIsolated: v.boolean(),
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
                { symbol: 'LTCBTC', orderId: 4, clientOrderId: 'oD7aesZqjEGlZrbtRpy5zB' },
                { symbol: 'LTCBTC', orderId: 5, clientOrderId: 'Jr1h6xirOxgeJOUuYQS7V3' },
              ],
            ],
          }),
        ),
      ),
    }),
  ),
})

export const getSapiV1MarginOpenOrderListHandler = defineHandler({
  query: v.object({
    isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
    symbol: v.optional(v.string()),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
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
        v.metadata({ examples: [31] }),
      ),
      contingencyType: v.pipe(v.string(), v.metadata({ examples: ['OCO'] })),
      listStatusType: v.pipe(v.string(), v.metadata({ examples: ['EXEC_STARTED'] })),
      listOrderStatus: v.pipe(v.string(), v.metadata({ examples: ['EXECUTING'] })),
      listClientOrderId: v.pipe(v.string(), v.metadata({ examples: ['wuB13fmulKj3YjdqWEcsnp'] })),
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
        v.metadata({ examples: [1565246080644] }),
      ),
      symbol: v.pipe(v.string(), v.metadata({ examples: ['LTCBTC'] })),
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
                { symbol: 'LTCBTC', orderId: 4, clientOrderId: 'r3EH2N76dHfLoSZWIUw1bT' },
                { symbol: 'LTCBTC', orderId: 5, clientOrderId: 'Cv1SnyPD3qhqpbjpYEHbd2' },
              ],
            ],
          }),
        ),
      ),
    }),
  ),
})

export const getSapiV1MarginMyTradesHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    fromId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    limit: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(MarginTradeSchema),
})

export const getSapiV1MarginMaxBorrowableHandler = defineHandler({
  query: v.object({
    asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
    isolatedSymbol: v.optional(v.string()),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    amount: v.pipe(
      v.string(),
      v.description(
        "account's currently max borrowable amount with sufficient system availability",
      ),
      v.metadata({ examples: ['1.69248805'] }),
    ),
    borrowLimit: v.pipe(
      v.string(),
      v.description('max borrowable amount limited by the account level'),
      v.metadata({ examples: ['60'] }),
    ),
  }),
})

export const getSapiV1MarginMaxTransferableHandler = defineHandler({
  query: v.object({
    asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
    isolatedSymbol: v.optional(v.string()),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.pipe(
    v.object({
      amount: v.pipe(
        v.string(),
        v.description(
          "Account's currently max borrowable amount with sufficient system availability",
        ),
      ),
      borrowLimit: v.pipe(
        v.string(),
        v.description('Max borrowable amount limited by the account level'),
      ),
    }),
    v.metadata({ examples: [{ amount: '1.69248805', borrowLimit: '60' }] }),
  ),
})

export const getSapiV1MarginTradeCoeffHandler = defineHandler({
  query: v.object({
    email: v.pipe(v.string(), v.metadata({ examples: ['me@email.com'] })),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.pipe(
    v.looseObject({
      normalBar: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Account's currently max borrowable amount with sufficient system availability",
          ),
          v.metadata({ examples: ['1.5'] }),
        ),
      ),
      marginCallBar: v.optional(
        v.pipe(
          v.string(),
          v.description('Max borrowable amount limited by the account level'),
          v.metadata({ examples: ['1.3'] }),
        ),
      ),
      forceLiquidationBar: v.optional(
        v.pipe(
          v.string(),
          v.description('Liquidation Margin Ratio'),
          v.metadata({ examples: ['1.1'] }),
        ),
      ),
    }),
    v.check((input) => ['amount', 'borrowLimit'].every((key) => key in input)),
  ),
})

export const getSapiV1MarginIsolatedAccountHandler = defineHandler({
  query: v.object({
    symbols: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT,BNBUSDT,ADAUSDT'] }))),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: IsolatedMarginAccountInfoSchema,
})

export const postSapiV1MarginIsolatedAccountHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    success: v.boolean(),
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
  }),
})

export const deleteSapiV1MarginIsolatedAccountHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    success: v.boolean(),
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
  }),
})

export const getSapiV1MarginIsolatedAccountLimitHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    enabledAccount: v.pipe(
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
      v.metadata({ examples: [5] }),
    ),
    maxAccount: v.pipe(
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
      v.metadata({ examples: [20] }),
    ),
  }),
})

export const getSapiV1MarginIsolatedAllPairsHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
      base: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      quote: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
      isMarginTrade: v.boolean(),
      isBuyAllowed: v.boolean(),
      isSellAllowed: v.boolean(),
    }),
  ),
})

export const getSapiV1BnbBurnHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: BnbBurnStatusSchema,
})

export const postSapiV1BnbBurnHandler = defineHandler({
  query: v.object({
    spotBNBBurn: v.optional(
      v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: ['true'] })),
    ),
    interestBNBBurn: v.optional(
      v.pipe(v.picklist(['true', 'false']), v.metadata({ examples: ['false'] })),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: BnbBurnStatusSchema,
})

export const getSapiV1MarginInterestRateHistoryHandler = defineHandler({
  query: v.object({
    asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
    vipLevel: v.optional(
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
    ),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      dailyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.00025000'] })),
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
        v.metadata({ examples: [1611544731000] }),
      ),
      vipLevel: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
})

export const getSapiV1MarginCrossMarginDataHandler = defineHandler({
  query: v.object({
    vipLevel: v.optional(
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
    ),
    coin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      vipLevel: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [0] }),
      ),
      coin: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      transferIn: v.boolean(),
      borrowable: v.boolean(),
      dailyInterest: v.pipe(v.string(), v.metadata({ examples: ['0.00026125'] })),
      yearlyInterest: v.pipe(v.string(), v.metadata({ examples: ['0.0953'] })),
      borrowLimit: v.pipe(v.string(), v.metadata({ examples: ['180'] })),
      marginablePairs: v.pipe(
        v.array(v.string()),
        v.metadata({ examples: [['BNBBTC', 'TRXBTC', 'ETHBTC', 'BTCUSDT']] }),
      ),
    }),
  ),
})

export const getSapiV1MarginIsolatedMarginDataHandler = defineHandler({
  query: v.object({
    vipLevel: v.optional(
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
    ),
    symbol: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] }))),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.partial(
      v.object({
        vipLevel: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [0] }),
        ),
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
        leverage: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
        data: v.pipe(
          v.array(
            v.partial(
              v.object({ coin: v.string(), dailyInterest: v.string(), borrowLimit: v.string() }),
            ),
          ),
          v.metadata({
            examples: [
              [
                { coin: 'BTC', dailyInterest: '0.00026125', borrowLimit: '270' },
                { coin: 'USDT', dailyInterest: '0.000475', borrowLimit: '2100000' },
              ],
            ],
          }),
        ),
      }),
    ),
  ),
})

export const getSapiV1MarginIsolatedMarginTierHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    tier: v.optional(v.pipe(v.string(), v.metadata({ examples: [1] }))),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.partial(
      v.object({
        symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
        tier: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [1] }),
        ),
        effectiveMultiple: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
        initialRiskRatio: v.pipe(v.string(), v.metadata({ examples: ['1.111'] })),
        liquidationRiskRatio: v.pipe(v.string(), v.metadata({ examples: ['1.05'] })),
        baseAssetMaxBorrowable: v.pipe(v.string(), v.metadata({ examples: ['9'] })),
        quoteAssetMaxBorrowable: v.pipe(v.string(), v.metadata({ examples: ['70000'] })),
      }),
    ),
  ),
})

export const getSapiV1MarginRateLimitOrderHandler = defineHandler({
  query: v.object({
    isIsolated: v.optional(v.string()),
    symbol: v.optional(v.string()),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      rateLimitType: v.pipe(v.string(), v.metadata({ examples: ['ORDERS'] })),
      interval: v.pipe(v.string(), v.metadata({ examples: ['SECOND'] })),
      intervalNum: v.pipe(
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
        v.metadata({ examples: [10] }),
      ),
      limit: v.pipe(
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
        v.metadata({ examples: [10000] }),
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
        v.metadata({ examples: [0] }),
      ),
    }),
  ),
})

export const getSapiV1MarginCrossMarginCollateralRatioHandler = defineHandler({
  response: v.array(
    v.object({
      collaterals: v.array(
        v.object({
          minUsdValue: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
          maxUsdValue: v.pipe(v.string(), v.metadata({ examples: ['13000000'] })),
          discountRate: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        }),
      ),
      assetNames: v.array(v.pipe(v.string(), v.metadata({ examples: ['BNX'] }))),
    }),
  ),
})

export const getSapiV1MarginExchangeSmallLiabilityHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      asset: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
      interest: v.pipe(v.string(), v.metadata({ examples: ['0.00083334'] })),
      principal: v.pipe(v.string(), v.metadata({ examples: ['0.001'] })),
      liabilityAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
      liabilityQty: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [0.3552] }),
      ),
    }),
  ),
})

export const getSapiV1MarginExchangeSmallLiabilityHistoryHandler = defineHandler({
  query: v.object({
    current: v.optional(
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
    ),
    size: v.optional(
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
    ),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    rows: v.array(
      v.object({
        asset: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
        amount: v.pipe(v.string(), v.metadata({ examples: ['0.00083434'] })),
        targetAsset: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
        targetAmount: v.pipe(v.string(), v.metadata({ examples: ['1.37576819'] })),
        bizType: v.pipe(v.string(), v.metadata({ examples: ['EXCHANGE_SMALL_LIABILITY'] })),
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
          v.metadata({ examples: [1672801339253] }),
        ),
      }),
    ),
  }),
})

export const getSapiV1MarginNextHourlyInterestRateHandler = defineHandler({
  query: v.object({
    assets: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC,ETH'] }))),
    isIsolated: v.optional(
      v.pipe(v.picklist(['TRUE', 'FALSE']), v.metadata({ examples: ['TRUE'] })),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      nextHourlyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.00000571'] })),
    }),
  ),
})

export const getSapiV1MarginCapitalFlowHandler = defineHandler({
  query: v.object({
    asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
    symbol: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] }))),
    type: v.optional(
      v.picklist([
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
      ]),
    ),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    fromId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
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
        v.metadata({ examples: [123456] }),
      ),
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
        v.metadata({ examples: [123123] }),
      ),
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
        v.metadata({ examples: [1691116657000] }),
      ),
      asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
      type: v.pipe(v.string(), v.metadata({ examples: ['BORROW'] })),
      amount: v.pipe(v.string(), v.metadata({ examples: ['101'] })),
    }),
  ),
})

export const getSapiV1MarginDelistScheduleHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.partial(
      v.object({
        delistTime: v.pipe(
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
          v.metadata({ examples: [1686161202000] }),
        ),
        crossMarginAssets: v.array(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
        isolatedMarginSymbols: v.array(v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] }))),
      }),
    ),
  ),
})

export const getSapiV1MarginAvailableInventoryHandler = defineHandler({
  query: v.object({
    type: v.picklist(['MARGIN', 'ISOLATED']),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    assets: v.object({
      MATIC: v.pipe(v.string(), v.metadata({ examples: ['100000000'] })),
      STPT: v.pipe(v.string(), v.metadata({ examples: ['100000000'] })),
      TVK: v.pipe(v.string(), v.metadata({ examples: ['100000000'] })),
      SHIB: v.pipe(v.string(), v.metadata({ examples: ['97409653'] })),
    }),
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
      v.metadata({ examples: [1699272487] }),
    ),
  }),
})

export const postSapiV1MarginManualLiquidationHandler = defineHandler({
  query: v.object({
    type: v.picklist(['MARGIN', 'ISOLATED']),
    symbol: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] }))),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      asset: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
      interest: v.pipe(v.string(), v.metadata({ examples: ['0.00083334'] })),
      principal: v.pipe(v.string(), v.metadata({ examples: ['0.001'] })),
      liabilityAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
      liabilityQty: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.metadata({ examples: [0.3552] }),
      ),
    }),
  ),
})

export const postSapiV1MarginOrderOtoHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
    listClientOrderId: v.optional(v.string()),
    newOrderRespType: v.optional(v.picklist(['ACK', 'RESULT', 'FULL'])),
    sideEffectType: v.optional(v.picklist(['NO_SIDE_EFFECT', 'MARGIN_BUY'])),
    selfTradePreventionMode: v.optional(
      v.pipe(
        v.picklist(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']),
        v.metadata({ examples: ['EXPIRE_TAKER'] }),
      ),
    ),
    autoRepayAtCancel: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    workingType: v.picklist(['LIMIT', 'LIMIT_MAKER']),
    workingSide: v.picklist(['BUY', 'SELL']),
    workingClientOrderId: v.optional(v.string()),
    workingPrice: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    workingQuantity: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    workingIcebergQty: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    workingTimeInForce: v.optional(v.picklist(['GTC', 'IOC', 'FOK'])),
    pendingType: v.picklist([
      'LIMIT',
      'MARKET',
      'STOP_LOSS',
      'STOP_LOSS_LIMIT',
      'TAKE_PROFIT',
      'TAKE_PROFIT_LIMIT',
      'LIMIT_MAKER',
    ]),
    pendingSide: v.picklist(['BUY', 'SELL']),
    pendingClientOrderId: v.optional(v.string()),
    pendingPrice: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    pendingStopPrice: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    pendingTrailingDelta: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    pendingQuantity: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    pendingIcebergQty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    pendingTimeInForce: v.optional(v.picklist(['GTC', 'IOC', 'FOK'])),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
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
      v.metadata({ examples: [13551] }),
    ),
    contingencyType: v.pipe(v.string(), v.metadata({ examples: ['OTO'] })),
    listStatusType: v.pipe(v.string(), v.metadata({ examples: ['EXEC_STARTED'] })),
    listOrderStatus: v.pipe(v.string(), v.metadata({ examples: ['EXECUTING'] })),
    listClientOrderId: v.pipe(v.string(), v.metadata({ examples: ['JDuOrsu0Ge8GTyvx8J7VTD'] })),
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
      v.metadata({ examples: [1725521998054] }),
    ),
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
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
              { symbol: 'BTCUSDT', orderId: 29896699, clientOrderId: 'y8RB6tQEMuHUXybqbtzTxk' },
              { symbol: 'BTCUSDT', orderId: 29896700, clientOrderId: 'dKQEdh5HhXb7Lpp85jz1dQ' },
            ],
          ],
        }),
      ),
    ),
    orderReports: v.array(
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
          price: v.string(),
          origQty: v.string(),
          executedQty: v.string(),
          cummulativeQuoteQty: v.string(),
          status: v.string(),
          timeInForce: v.string(),
          type: v.string(),
          side: v.string(),
          selfTradePreventionMode: v.string(),
        }),
        v.metadata({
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
    ),
  }),
})

export const postSapiV1MarginOrderOtocoHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    isIsolated: v.optional(v.picklist(['TRUE', 'FALSE'])),
    sideEffectType: v.optional(v.picklist(['NO_SIDE_EFFECT', 'MARGIN_BUY'])),
    autoRepayAtCancel: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    listClientOrderId: v.optional(v.string()),
    newOrderRespType: v.optional(v.picklist(['ACK', 'RESULT', 'FULL'])),
    selfTradePreventionMode: v.optional(
      v.pipe(
        v.picklist(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE']),
        v.metadata({ examples: ['EXPIRE_TAKER'] }),
      ),
    ),
    workingType: v.picklist(['LIMIT', 'LIMIT_MAKER']),
    workingSide: v.picklist(['BUY', 'SELL']),
    workingClientOrderId: v.optional(v.string()),
    workingPrice: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    workingQuantity: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    workingIcebergQty: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    workingTimeInForce: v.optional(v.picklist(['GTC', 'IOC', 'FOK'])),
    pendingSide: v.picklist(['BUY', 'SELL']),
    pendingQuantity: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    pendingAboveType: v.picklist(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT']),
    pendingAboveClientOrderId: v.optional(v.string()),
    pendingAbovePrice: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    pendingAboveStopPrice: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    pendingAboveTrailingDelta: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    pendingAboveIcebergQty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    pendingAboveTimeInForce: v.optional(v.picklist(['GTC', 'IOC', 'FOK'])),
    pendingBelowType: v.optional(v.picklist(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT'])),
    pendingBelowClientOrderId: v.optional(v.string()),
    pendingBelowPrice: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    pendingBelowStopPrice: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    pendingBelowTrailingDelta: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    pendingBelowIcebergQty: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    pendingBelowTimeInForce: v.optional(v.picklist(['GTC', 'IOC', 'FOK'])),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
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
      v.metadata({ examples: [13551] }),
    ),
    contingencyType: v.pipe(v.string(), v.metadata({ examples: ['OTOCO'] })),
    listStatusType: v.pipe(v.string(), v.metadata({ examples: ['EXEC_STARTED'] })),
    listOrderStatus: v.pipe(v.string(), v.metadata({ examples: ['EXECUTING'] })),
    listClientOrderId: v.pipe(v.string(), v.metadata({ examples: ['u2AUo48LLef5qVenRtwJZy'] })),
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
      v.metadata({ examples: [1725521881300] }),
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
              { symbol: 'BNBUSDT', orderId: 28282534, clientOrderId: 'IfYDxvrZI4kiyqYpRH13iI' },
              { symbol: 'BNBUSDT', orderId: 28282535, clientOrderId: '0HCSsPRxVfW8BkTUy9z4np' },
              { symbol: 'BNBUSDT', orderId: 28282536, clientOrderId: 'dypsgdxWnLY75kwT930cbD' },
            ],
          ],
        }),
      ),
    ),
    orderReports: v.array(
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
          price: v.string(),
          origQty: v.string(),
          executedQty: v.string(),
          cummulativeQuoteQty: v.string(),
          status: v.string(),
          timeInForce: v.string(),
          type: v.string(),
          side: v.string(),
          selfTradePreventionMode: v.string(),
        }),
        v.metadata({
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
    ),
  }),
})

export const postSapiV1MarginMaxLeverageHandler = defineHandler({
  query: v.object({
    maxLeverage: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [3] }),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
})

export const getSapiV1MarginLeverageBracketHandler = defineHandler({
  response: v.array(
    v.object({
      assetNames: v.array(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
      rank: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      brackets: v.array(
        v.partial(
          v.object({
            leverage: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
            maxDebt: v.pipe(v.number(), v.metadata({ examples: [1000000] })),
            maintenanceMarginRate: v.pipe(v.number(), v.metadata({ examples: [0.02] })),
            initialMarginRate: v.pipe(v.number(), v.metadata({ examples: [0.1112] })),
            fastNum: v.pipe(v.number(), v.metadata({ examples: [60000] })),
          }),
        ),
      ),
    }),
  ),
})

export const getSapiV1SystemStatusHandler = defineHandler({
  response: v.object({
    status: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('0: normal, 1：system maintenance'),
      v.metadata({ examples: [0] }),
    ),
    msg: v.pipe(
      v.string(),
      v.description('"normal", "system_maintenance"'),
      v.metadata({ examples: ['normal'] }),
    ),
  }),
})

export const getSapiV1CapitalConfigGetallHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      coin: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      depositAllEnable: v.boolean(),
      free: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
      freeze: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
      ipoable: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
      ipoing: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
      isLegalMoney: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      locked: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
      name: v.pipe(v.string(), v.metadata({ examples: ['Bitcoin'] })),
      networkList: v.array(
        v.object({
          addressRegex: v.pipe(v.string(), v.metadata({ examples: ['^(bnb1)[0-9a-z]{38}$'] })),
          coin: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
          depositDesc: v.pipe(
            v.string(),
            v.description('shown only when "depositEnable" is false.'),
            v.metadata({ examples: ['Wallet Maintenance, Deposit Suspended'] }),
          ),
          depositEnable: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          isDefault: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          memoRegex: v.pipe(v.string(), v.metadata({ examples: ['^[0-9A-Za-z\\-_]{1,120}$'] })),
          minConfirm: v.pipe(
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
            v.description('min number for balance confirmation.'),
            v.metadata({ examples: [1] }),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['BEP2'] })),
          network: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
          specialTips: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'Both a MEMO and an Address are required to successfully deposit your BEP2-BTCB tokens to Binance.',
              ],
            }),
          ),
          unLockConfirm: v.pipe(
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
            v.description('confirmation number for balance unlock.'),
            v.metadata({ examples: [0] }),
          ),
          withdrawDesc: v.pipe(
            v.string(),
            v.description('shown only when "withdrawEnable" is false'),
            v.metadata({ examples: ['Wallet Maintenance, Withdrawal Suspended'] }),
          ),
          withdrawEnable: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          withdrawFee: v.pipe(v.string(), v.metadata({ examples: ['0.00000220'] })),
          withdrawIntegerMultiple: v.pipe(v.string(), v.metadata({ examples: ['0.00000001'] })),
          withdrawMax: v.pipe(v.string(), v.metadata({ examples: ['9999999999.99999999'] })),
          withdrawMin: v.pipe(v.string(), v.metadata({ examples: ['0.00000440'] })),
          sameAddress: v.boolean(),
        }),
      ),
      storage: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
      trading: v.boolean(),
      withdrawAllEnable: v.boolean(),
      withdrawing: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
    }),
  ),
})

export const getSapiV1AccountSnapshotHandler = defineHandler({
  query: v.object({
    type: v.picklist(['SPOT', 'MARGIN', 'FUTURES']),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 7, maximum: 30 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(7),
          v.maxValue(30),
        ),
        '7',
      ),
      v.metadata({ default: 7 }),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.union([SnapshotSpotSchema, SnapshotMarginSchema, SnapshotFuturesSchema]),
})

export const postSapiV1AccountDisableFastWithdrawSwitchHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({}),
})

export const postSapiV1AccountEnableFastWithdrawSwitchHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({}),
})

export const postSapiV1CapitalWithdrawApplyHandler = defineHandler({
  query: v.object({
    coin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
    withdrawOrderId: v.optional(v.string()),
    network: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
    address: v.string(),
    addressTag: v.optional(v.string()),
    amount: v.pipe(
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
    transactionFeeFlag: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    name: v.optional(v.string()),
    walletType: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['7213fea8e94b4a5593d507237e5a555b'] })),
  }),
})

export const getSapiV1CapitalDepositHisrecHandler = defineHandler({
  query: v.object({
    coin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
    status: v.optional(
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
    ),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    offset: v.optional(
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
    ),
    limit: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      amount: v.pipe(v.string(), v.metadata({ examples: ['0.00999800'] })),
      coin: v.pipe(v.string(), v.metadata({ examples: ['PAXG'] })),
      network: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
      status: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
      address: v.pipe(
        v.string(),
        v.metadata({ examples: ['0x788cabe9236ce061e5a892e1a59395a81fc8d62c'] }),
      ),
      addressTag: v.pipe(v.string(), v.metadata({ examples: [''] })),
      txId: v.pipe(
        v.string(),
        v.metadata({
          examples: ['0xaad4654a3234aa6118af9b4b335f5ae81c360b2394721c019b5d1e75328b09f3'],
        }),
      ),
      insertTime: v.pipe(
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
        v.metadata({ examples: [1599621997000] }),
      ),
      transferType: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [0] }),
      ),
      unlockConfirm: v.pipe(
        v.string(),
        v.description('confirm times for unlocking'),
        v.metadata({ examples: ['12/12'] }),
      ),
      confirmTimes: v.pipe(v.string(), v.metadata({ examples: ['12/12'] })),
    }),
  ),
})

export const getSapiV1CapitalWithdrawHistoryHandler = defineHandler({
  query: v.object({
    coin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
    withdrawOrderId: v.optional(v.string()),
    status: v.optional(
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
    ),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    offset: v.optional(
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
    ),
    limit: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      address: v.pipe(
        v.string(),
        v.metadata({ examples: ['0x94df8b352de7f46f64b01d3666bf6e936e44ce60'] }),
      ),
      amount: v.pipe(v.string(), v.metadata({ examples: ['8.91000000'] })),
      applyTime: v.pipe(v.string(), v.metadata({ examples: ['2019-10-12 11:12:02'] })),
      coin: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
      id: v.pipe(v.string(), v.metadata({ examples: ['b6ae22b3aa844210a7041aee7589627c'] })),
      withdrawOrderId: v.pipe(
        v.string(),
        v.description("will not be returned if there's no withdrawOrderId for this withdraw."),
        v.metadata({ examples: ['WITHDRAWtest123'] }),
      ),
      network: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
      transferType: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('1 for internal transfer, 0 for external transfer'),
        v.metadata({ examples: [0] }),
      ),
      status: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [6] }),
      ),
      transactionFee: v.pipe(v.string(), v.metadata({ examples: ['0.004'] })),
      confirmNo: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [3] }),
        ),
      ),
      info: v.optional(
        v.pipe(
          v.string(),
          v.description('Reason for withdrawal failure'),
          v.metadata({ examples: ['The address is not valid. Please confirm with the recipient'] }),
        ),
      ),
      txId: v.pipe(
        v.string(),
        v.metadata({
          examples: ['0xb5ef8c13b968a406cc62a93a8bd80f9e9a906ef1b3fcf20a2e48573c17659268'],
        }),
      ),
    }),
  ),
})

export const getSapiV1CapitalDepositAddressHandler = defineHandler({
  query: v.object({
    coin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
    network: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    address: v.pipe(v.string(), v.metadata({ examples: ['1HPn8Rx2y6nNSfagQBKy27GB99Vbzg89wv'] })),
    coin: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
    tag: v.pipe(v.string(), v.metadata({ examples: [''] })),
    url: v.pipe(
      v.string(),
      v.metadata({ examples: ['https://btc.com/1HPn8Rx2y6nNSfagQBKy27GB99Vbzg89wv'] }),
    ),
  }),
})

export const getSapiV1AccountStatusHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({ data: v.pipe(v.string(), v.metadata({ examples: ['Normal'] })) }),
})

export const getSapiV1AccountApiTradingStatusHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    data: v.object({
      isLocked: v.pipe(
        v.boolean(),
        v.description('API trading function is locked or not'),
        v.metadata({ examples: [false] }),
      ),
      plannedRecoverTime: v.pipe(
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
        v.description('If API trading function is locked, this is the planned recover time'),
        v.metadata({ examples: [0] }),
      ),
      triggerCondition: v.object({
        GCR: v.pipe(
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
          v.description('Number of GTC orders'),
          v.metadata({ examples: [150] }),
        ),
        IFER: v.pipe(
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
          v.description('Number of FOK/IOC orders'),
          v.metadata({ examples: [150] }),
        ),
        UFR: v.pipe(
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
          v.description('Number of orders'),
          v.metadata({ examples: [300] }),
        ),
      }),
      indicators: v.pipe(
        v.object({
          BTCUSDT: v.array(
            v.object({
              i: v.pipe(
                v.string(),
                v.description('Unfilled Ratio (UFR)'),
                v.metadata({ examples: ['UFR'] }),
              ),
              c: v.pipe(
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
                v.description('Count of all orders'),
                v.metadata({ examples: [20] }),
              ),
              v: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Current UFR value'),
                v.metadata({ examples: [0.05] }),
              ),
              t: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Trigger UFR value'),
                v.metadata({ examples: [0.99] }),
              ),
            }),
          ),
        }),
        v.description('The indicators updated every 30 seconds'),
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
        v.metadata({ examples: [1547630471725] }),
      ),
    }),
  }),
})

export const getSapiV1AssetDribbletHandler = defineHandler({
  query: v.object({
    accountType: v.optional(v.picklist(['SPOT', 'MARGIN'])),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    total: v.pipe(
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
      v.description('Total counts of exchange'),
      v.metadata({ examples: [8] }),
    ),
    userAssetDribblets: v.array(
      v.object({
        operateTime: v.pipe(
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
          v.metadata({ examples: [1615985535000] }),
        ),
        totalTransferedAmount: v.pipe(
          v.string(),
          v.description('Total transfered BNB amount for this exchange.'),
          v.metadata({ examples: ['0.00132256'] }),
        ),
        totalServiceChargeAmount: v.pipe(
          v.string(),
          v.description('Total service charge amount for this exchange.'),
          v.metadata({ examples: ['0.00002699'] }),
        ),
        transId: v.pipe(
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
          v.metadata({ examples: [45178372831] }),
        ),
        userAssetDribbletDetails: v.array(
          v.object({
            transId: v.pipe(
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
              v.metadata({ examples: [4359321] }),
            ),
            serviceChargeAmount: v.pipe(v.string(), v.metadata({ examples: ['0.000009'] })),
            amount: v.pipe(v.string(), v.metadata({ examples: ['0.0009'] })),
            operateTime: v.pipe(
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
              v.metadata({ examples: [1615985535000] }),
            ),
            transferedAmount: v.pipe(v.string(), v.metadata({ examples: ['0.000441'] })),
            fromAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
          }),
        ),
      }),
    ),
  }),
})

export const postSapiV1AssetDustBtcHandler = defineHandler({
  query: v.object({
    accountType: v.optional(v.picklist(['SPOT', 'MARGIN'])),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    details: v.array(
      v.object({
        asset: v.pipe(v.string(), v.metadata({ examples: ['ADA'] })),
        assetFullName: v.pipe(v.string(), v.metadata({ examples: ['ADA'] })),
        amountFree: v.pipe(
          v.string(),
          v.description('Convertible amount'),
          v.metadata({ examples: ['6.21'] }),
        ),
        toBTC: v.pipe(
          v.string(),
          v.description('BTC amount'),
          v.metadata({ examples: ['0.00016848'] }),
        ),
        toBNB: v.pipe(
          v.string(),
          v.description('BNB amount(Not deducted commission fee'),
          v.metadata({ examples: ['0.01777302'] }),
        ),
        toBNBOffExchange: v.pipe(
          v.string(),
          v.description('BNB amount(Deducted commission fee'),
          v.metadata({ examples: ['0.01741756'] }),
        ),
        exchange: v.pipe(
          v.string(),
          v.description('Commission fee'),
          v.metadata({ examples: ['0.00035546'] }),
        ),
      }),
    ),
    totalTransferBtc: v.pipe(v.string(), v.metadata({ examples: ['0.00016848'] })),
    totalTransferBNB: v.pipe(v.string(), v.metadata({ examples: ['0.01777302'] })),
    dribbletPercentage: v.pipe(
      v.string(),
      v.description('Commission fee'),
      v.metadata({ examples: ['0.02'] }),
    ),
  }),
})

export const postSapiV1AssetDustHandler = defineHandler({
  query: v.object({
    asset: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    accountType: v.optional(v.picklist(['SPOT', 'MARGIN'])),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    totalServiceCharge: v.pipe(v.string(), v.metadata({ examples: ['0.02102542'] })),
    totalTransfered: v.pipe(v.string(), v.metadata({ examples: ['1.05127099'] })),
    transferResult: v.array(
      v.object({
        amount: v.pipe(v.string(), v.metadata({ examples: ['0.03000000'] })),
        fromAsset: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
        operateTime: v.pipe(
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
          v.metadata({ examples: [1563368549307] }),
        ),
        serviceChargeAmount: v.pipe(v.string(), v.metadata({ examples: ['0.00500000'] })),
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
          v.metadata({ examples: [2970932918] }),
        ),
        transferedAmount: v.pipe(v.string(), v.metadata({ examples: ['0.25000000'] })),
      }),
    ),
  }),
})

export const getSapiV1AssetAssetDividendHandler = defineHandler({
  query: v.object({
    asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.maxValue(500),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    rows: v.array(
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
          v.metadata({ examples: [242006910] }),
        ),
        amount: v.pipe(v.string(), v.metadata({ examples: ['10.00000000'] })),
        asset: v.pipe(v.string(), v.metadata({ examples: ['BHFT'] })),
        divTime: v.pipe(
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
          v.metadata({ examples: [1563189166000] }),
        ),
        enInfo: v.pipe(v.string(), v.metadata({ examples: ['BHFT distribution'] })),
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
          v.metadata({ examples: [2968885920] }),
        ),
      }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
  }),
})

export const getSapiV1AssetAssetDetailHandler = defineHandler({
  query: v.object({
    asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    CTR: v.object({
      minWithdrawAmount: v.pipe(v.string(), v.metadata({ examples: ['70.00000000'] })),
      depositStatus: v.pipe(
        v.boolean(),
        v.description("deposit status (false if ALL of networks' are false)"),
        v.metadata({ examples: [false] }),
      ),
      withdrawFee: v.pipe(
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
        v.metadata({ examples: [35] }),
      ),
      withdrawStatus: v.pipe(
        v.boolean(),
        v.description("withdrawStatus status (false if ALL of networks' are false)"),
      ),
      depositTip: v.pipe(v.string(), v.metadata({ examples: ['Delisted, Deposit Suspended'] })),
    }),
  }),
})

export const getSapiV1AssetTradeFeeHandler = defineHandler({
  query: v.object({
    symbol: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] }))),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      symbol: v.pipe(v.string(), v.metadata({ examples: ['ADABNB'] })),
      makerCommission: v.pipe(v.string(), v.metadata({ examples: ['0.001'] })),
      takerCommission: v.pipe(v.string(), v.metadata({ examples: ['0.001'] })),
    }),
  ),
})

export const getSapiV1AssetTransferHandler = defineHandler({
  query: v.object({
    type: v.pipe(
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
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    current: v.optional(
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
    ),
    size: v.optional(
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
    ),
    fromSymbol: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] }))),
    toSymbol: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] }))),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
    rows: v.array(
      v.object({
        asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
        amount: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        type: v.pipe(v.string(), v.metadata({ examples: ['MAIN_UMFUTUR'] })),
        status: v.pipe(v.string(), v.metadata({ examples: ['CONFIRMED'] })),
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
          v.metadata({ examples: [11415955596] }),
        ),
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
          v.metadata({ examples: [1544433328000] }),
        ),
      }),
    ),
  }),
})

export const postSapiV1AssetTransferHandler = defineHandler({
  query: v.object({
    type: v.pipe(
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
    asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
    amount: v.pipe(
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
    fromSymbol: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] }))),
    toSymbol: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] }))),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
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
      v.metadata({ examples: [13526853623] }),
    ),
  }),
})

export const postSapiV1AssetGetFundingAssetHandler = defineHandler({
  query: v.object({
    asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
    needBtcValuation: v.optional(v.picklist(['true', 'false'])),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
      free: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      locked: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      freeze: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      withdrawing: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      btcValuation: v.pipe(v.string(), v.metadata({ examples: ['0.00000091'] })),
    }),
  ),
})

export const postSapiV3AssetGetUserAssetHandler = defineHandler({
  query: v.object({
    asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
    needBtcValuation: v.optional(v.picklist(['true', 'false'])),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      asset: v.pipe(v.string(), v.metadata({ examples: ['AVAX'] })),
      free: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      locked: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      freeze: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      withdrawing: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      ipoable: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      btcValuation: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
    }),
  ),
})

export const postSapiV1AssetConvertTransferHandler = defineHandler({
  query: v.object({
    clientTranId: v.string(),
    asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
    amount: v.pipe(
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
    targetAsset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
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
      v.metadata({ examples: [118263407119] }),
    ),
    status: v.pipe(v.string(), v.metadata({ examples: ['S'] })),
  }),
})

export const getSapiV1AssetConvertTransferQueryByPageHandler = defineHandler({
  query: v.object({
    tranId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [118263615991] }),
      ),
    ),
    asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
    startTime: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    endTime: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    accountType: v.optional(v.picklist(['MAIN', 'CARD'])),
    current: v.optional(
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
    ),
    size: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
    rows: v.array(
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
          v.metadata({ examples: [118263407119] }),
        ),
        type: v.pipe(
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
          v.metadata({ examples: [244] }),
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
          v.metadata({ examples: [1664442078000] }),
        ),
        deductedAsset: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
        deductedAmount: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        targetAsset: v.pipe(v.string(), v.metadata({ examples: ['USDC'] })),
        targetAmount: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        status: v.pipe(v.string(), v.metadata({ examples: ['S'] })),
        accountType: v.pipe(v.string(), v.metadata({ examples: ['MAIN'] })),
      }),
    ),
  }),
})

export const getSapiV1AssetLedgerTransferCloudMiningQueryByPageHandler = defineHandler({
  query: v.object({
    tranId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [118263615991] }),
      ),
    ),
    clientTranId: v.optional(v.string()),
    asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
    startTime: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    endTime: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    current: v.optional(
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
    ),
    size: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
    rows: v.array(
      v.object({
        createTime: v.pipe(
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
          v.metadata({ examples: [1667880112000] }),
        ),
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
          v.metadata({ examples: [121230610120] }),
        ),
        type: v.pipe(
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
          v.metadata({ examples: [248] }),
        ),
        asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
        amount: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        status: v.pipe(v.string(), v.metadata({ examples: ['S'] })),
      }),
    ),
  }),
})

export const getSapiV1AccountApiRestrictionsHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    ipRestrict: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    createTime: v.pipe(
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
      v.metadata({ examples: [1623840271000] }),
    ),
    enableInternalTransfer: v.pipe(
      v.boolean(),
      v.description(
        'This option authorizes this key to transfer funds between your master account and your sub account instantly',
      ),
    ),
    enableFutures: v.pipe(
      v.boolean(),
      v.description(
        'API Key created before your futures account opened does not support futures API service',
      ),
      v.metadata({ examples: [false] }),
    ),
    enablePortfolioMarginTrading: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'API Key created before your activate portfolio margin does not support portfolio margin API service',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    enableVanillaOptions: v.pipe(
      v.boolean(),
      v.description('Authorizes this key to Vanilla options trading'),
      v.metadata({ examples: [false] }),
    ),
    permitsUniversalTransfer: v.pipe(
      v.boolean(),
      v.description(
        "Authorizes this key to be used for a dedicated universal transfer API to transfer multiple supported currencies. Each business's own transfer API rights are not affected by this authorization",
      ),
    ),
    enableReading: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    enableSpotAndMarginTrading: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    enableWithdrawals: v.pipe(
      v.boolean(),
      v.description(
        'This option allows you to withdraw via API. You must apply the IP Access Restriction filter in order to enable withdrawals',
      ),
      v.metadata({ examples: [false] }),
    ),
    enableMargin: v.pipe(
      v.boolean(),
      v.description(
        'This option can be adjusted after the Cross Margin account transfer is completed',
      ),
      v.metadata({ examples: [false] }),
    ),
    tradingAuthorityExpirationTime: v.pipe(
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
      v.description('Expiration time for spot and margin trading permission'),
      v.metadata({ examples: [1628985600000] }),
    ),
  }),
})

export const getSapiV1CapitalContractConvertibleCoinsHandler = defineHandler({
  response: v.object({
    convertEnabled: v.boolean(),
    coins: v.array(v.pipe(v.string(), v.metadata({ examples: ['USDC'] }))),
    exchangeRates: v.object({
      USDC: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      TUSD: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      USDP: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
    }),
  }),
})

export const postSapiV1CapitalContractConvertibleCoinsHandler = defineHandler({
  query: v.object({
    coin: v.string(),
    enable: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
  }),
  response: v.object({}),
})

export const postSapiV1SubAccountVirtualSubAccountHandler = defineHandler({
  query: v.object({
    subAccountString: v.string(),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    email: v.pipe(v.string(), v.metadata({ examples: ['addsdd_virtual@aasaixwqnoemail.com'] })),
  }),
})

export const getSapiV1SubAccountListHandler = defineHandler({
  query: v.object({
    email: v.optional(v.string()),
    isFreeze: v.optional(v.picklist(['true', 'false'])),
    page: v.optional(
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
    ),
    limit: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    subAccounts: v.array(
      v.object({
        email: v.pipe(v.string(), v.metadata({ examples: ['testsub@gmail.com'] })),
        isFreeze: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        createTime: v.pipe(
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
          v.metadata({ examples: [1544433328000] }),
        ),
        isManagedSubAccount: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        isAssetManagementSubAccount: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      }),
    ),
  }),
})

export const getSapiV1SubAccountSubTransferHistoryHandler = defineHandler({
  query: v.object({
    fromEmail: v.optional(v.string()),
    toEmail: v.optional(v.string()),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    page: v.optional(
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
    ),
    limit: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      from: v.pipe(v.string(), v.metadata({ examples: ['aaa@test.com'] })),
      to: v.pipe(v.string(), v.metadata({ examples: ['bbb@test.com'] })),
      asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      qty: v.pipe(v.string(), v.metadata({ examples: [10] })),
      status: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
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
        v.metadata({ examples: [6489943656] }),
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
        v.metadata({ examples: [1544433328000] }),
      ),
    }),
  ),
})

export const getSapiV1SubAccountFuturesInternalTransferHandler = defineHandler({
  query: v.object({
    email: v.string(),
    futuresType: v.pipe(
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
      v.metadata({ examples: [2] }),
    ),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    page: v.optional(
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
    ),
    limit: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    success: v.boolean(),
    futuresType: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [2] }),
    ),
    transfers: v.array(
      v.object({
        from: v.pipe(v.string(), v.metadata({ examples: ['aaa@test.com'] })),
        to: v.pipe(v.string(), v.metadata({ examples: ['bbb@test.com'] })),
        asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        qty: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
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
          v.metadata({ examples: [11897001102] }),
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
          v.metadata({ examples: [1544433328000] }),
        ),
      }),
    ),
  }),
})

export const postSapiV1SubAccountFuturesInternalTransferHandler = defineHandler({
  query: v.object({
    fromEmail: v.string(),
    toEmail: v.string(),
    futuresType: v.pipe(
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
      v.metadata({ examples: [2] }),
    ),
    asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
    amount: v.pipe(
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
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    success: v.boolean(),
    txnId: v.pipe(v.string(), v.metadata({ examples: ['2934662589'] })),
  }),
})

export const getSapiV3SubAccountAssetsHandler = defineHandler({
  query: v.object({
    email: v.string(),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    balances: v.array(
      v.object({
        asset: v.pipe(v.string(), v.metadata({ examples: ['ADA'] })),
        free: v.pipe(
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
          v.metadata({ examples: [10000] }),
        ),
        locked: v.pipe(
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
      }),
    ),
  }),
})

export const getSapiV1SubAccountSpotSummaryHandler = defineHandler({
  query: v.object({
    email: v.optional(v.string()),
    page: v.optional(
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
    ),
    size: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    totalCount: v.pipe(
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
    masterAccountTotalAsset: v.pipe(v.string(), v.metadata({ examples: ['0.23231201'] })),
    spotSubUserAssetBtcVoList: v.array(
      v.object({
        email: v.pipe(v.string(), v.metadata({ examples: ['sub123@test.com'] })),
        totalAsset: v.pipe(v.string(), v.metadata({ examples: ['9999.00000000'] })),
      }),
    ),
  }),
})

export const getSapiV1CapitalDepositSubAddressHandler = defineHandler({
  query: v.object({
    email: v.string(),
    coin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
    network: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    address: v.pipe(v.string(), v.metadata({ examples: ['TDunhSa7jkTNuKrusUTU1MUHtqXoBPKETV'] })),
    coin: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
    tag: v.pipe(v.string(), v.metadata({ examples: [''] })),
    url: v.pipe(
      v.string(),
      v.metadata({
        examples: ['https://tronscan.org/#/address/TDunhSa7jkTNuKrusUTU1MUHtqXoBPKETV'],
      }),
    ),
  }),
})

export const getSapiV1CapitalDepositSubHisrecHandler = defineHandler({
  query: v.object({
    email: v.string(),
    coin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
    status: v.optional(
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
    ),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    offset: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      amount: v.pipe(v.string(), v.metadata({ examples: ['0.00999800'] })),
      coin: v.pipe(v.string(), v.metadata({ examples: ['PAXG'] })),
      network: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
      status: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
      address: v.pipe(
        v.string(),
        v.metadata({ examples: ['0x788cabe9236ce061e5a892e1a59395a81fc8d62c'] }),
      ),
      addressTag: v.pipe(v.string(), v.metadata({ examples: [''] })),
      txId: v.pipe(
        v.string(),
        v.metadata({
          examples: ['0xaad4654a3234aa6118af9b4b335f5ae81c360b2394721c019b5d1e75328b09f3'],
        }),
      ),
      insertTime: v.pipe(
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
        v.metadata({ examples: [1599621997000] }),
      ),
      transferType: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [0] }),
      ),
      confirmTimes: v.pipe(v.string(), v.metadata({ examples: ['12/12'] })),
    }),
  ),
})

export const postSapiV1CapitalDepositCreditApplyHandler = defineHandler({
  query: v.object({
    depositId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    txId: v.optional(v.string()),
    subAccountId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    subUserId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    code: v.pipe(v.string(), v.metadata({ examples: ['000000'] })),
    message: v.pipe(v.string(), v.metadata({ examples: ['success'] })),
    data: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  }),
})

export const getSapiV1AssetWalletBalanceHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      activate: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      balance: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      walletName: v.pipe(v.string(), v.metadata({ examples: ['Spot'] })),
    }),
  ),
})

export const getSapiV1AssetCustodyTransferHistoryHandler = defineHandler({
  query: v.object({
    email: v.pipe(v.string(), v.metadata({ examples: ['alice@test.com'] })),
    startTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1695205406000] }),
    ),
    endTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1695205396000] }),
    ),
    type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Delegate'] }))),
    asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
    current: v.optional(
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
    ),
    size: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3316] })),
    rows: v.array(
      v.object({
        clientTranId: v.pipe(v.string(), v.metadata({ examples: ['293915932290879488'] })),
        transferType: v.pipe(v.string(), v.metadata({ examples: ['Undelegate'] })),
        asset: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
        amount: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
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
          v.metadata({ examples: [1695205406000] }),
        ),
      }),
    ),
  }),
})

export const getSapiV1CapitalDepositAddressListHandler = defineHandler({
  query: v.object({
    coin: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
    network: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      coin: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
      address: v.pipe(
        v.string(),
        v.metadata({ examples: ['0xD316E95Fd9E8E237Cb11f8200Babbc5D8D177BA4'] }),
      ),
      isDefault: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
})

export const getSapiV1SpotDelistScheduleHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      delistTime: v.pipe(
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
        v.metadata({ examples: [1686161202000] }),
      ),
      symbol: v.pipe(v.array(v.string()), v.metadata({ examples: [['ADAUSDT', 'BNBUSDT']] })),
    }),
  ),
})

export const getSapiV1CapitalWithdrawAddressListHandler = defineHandler({
  response: v.array(
    v.object({
      address: v.pipe(
        v.string(),
        v.metadata({ examples: ['0xD316E95Fd9E8E237Cb11f8200Babbc5D8D177BA4'] }),
      ),
      addressTag: v.pipe(v.string(), v.metadata({ examples: ['101764890'] })),
      coin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
      name: v.pipe(v.string(), v.metadata({ examples: [''] })),
      network: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
      origin: v.pipe(v.string(), v.metadata({ examples: [''] })),
      originType: v.pipe(v.string(), v.metadata({ examples: [''] })),
      whiteStatus: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    }),
  ),
})

export const getSapiV1AccountInfoHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    vipLevel: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [0] }),
    ),
    isMarginEnabled: v.pipe(
      v.boolean(),
      v.description('true or false for margin.'),
      v.metadata({ examples: [true] }),
    ),
    isFutureEnabled: v.pipe(
      v.boolean(),
      v.description('true or false for futures.'),
      v.metadata({ examples: [true] }),
    ),
  }),
})

export const getSapiV1SubAccountStatusHandler = defineHandler({
  query: v.object({
    email: v.optional(v.string()),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      email: v.pipe(v.string(), v.metadata({ examples: ['123@test.com'] })),
      isSubUserEnabled: v.boolean(),
      isUserActive: v.boolean(),
      insertTime: v.pipe(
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
        v.description('sub account create time'),
        v.metadata({ examples: [1570791523523] }),
      ),
      isMarginEnabled: v.boolean(),
      isFutureEnabled: v.boolean(),
      mobile: v.pipe(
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
        v.description('user mobile number'),
        v.metadata({ examples: [1570791523523] }),
      ),
    }),
  ),
})

export const postSapiV1SubAccountMarginEnableHandler = defineHandler({
  query: v.object({
    email: v.string(),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    email: v.pipe(v.string(), v.metadata({ examples: ['123@test.com'] })),
    isMarginEnabled: v.boolean(),
  }),
})

export const getSapiV1SubAccountMarginAccountHandler = defineHandler({
  query: v.object({
    email: v.string(),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    email: v.pipe(v.string(), v.metadata({ examples: ['123@test.com'] })),
    marginLevel: v.pipe(v.string(), v.metadata({ examples: ['11.64405625'] })),
    totalAssetOfBtc: v.pipe(v.string(), v.metadata({ examples: ['6.82728457'] })),
    totalLiabilityOfBtc: v.pipe(v.string(), v.metadata({ examples: ['0.58633215'] })),
    totalNetAssetOfBtc: v.pipe(v.string(), v.metadata({ examples: ['6.24095242'] })),
    marginTradeCoeffVo: v.object({
      forceLiquidationBar: v.pipe(
        v.string(),
        v.description('Liquidation margin ratio'),
        v.metadata({ examples: ['1.10000000'] }),
      ),
      marginCallBar: v.pipe(
        v.string(),
        v.description('Margin call margin ratio'),
        v.metadata({ examples: ['1.50000000'] }),
      ),
      normalBar: v.pipe(
        v.string(),
        v.description('Initial margin ratio'),
        v.metadata({ examples: ['2.00000000'] }),
      ),
    }),
    marginUserAssetVoList: v.array(
      v.object({
        asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        borrowed: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
        free: v.pipe(v.string(), v.metadata({ examples: ['0.00499500'] })),
        interest: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
        locked: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
        netAsset: v.pipe(v.string(), v.metadata({ examples: ['0.00499500'] })),
      }),
    ),
  }),
})

export const getSapiV1SubAccountMarginAccountSummaryHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    totalAssetOfBtc: v.pipe(v.string(), v.metadata({ examples: ['4.33333333'] })),
    totalLiabilityOfBtc: v.pipe(v.string(), v.metadata({ examples: ['2.11111112'] })),
    totalNetAssetOfBtc: v.pipe(v.string(), v.metadata({ examples: ['2.22222221'] })),
    subAccountList: v.array(
      v.object({
        email: v.pipe(v.string(), v.metadata({ examples: ['123@test.com'] })),
        totalAssetOfBtc: v.pipe(v.string(), v.metadata({ examples: ['2.11111111'] })),
        totalLiabilityOfBtc: v.pipe(v.string(), v.metadata({ examples: ['1.11111111'] })),
        totalNetAssetOfBtc: v.pipe(v.string(), v.metadata({ examples: ['1.00000000'] })),
      }),
    ),
  }),
})

export const postSapiV1SubAccountFuturesEnableHandler = defineHandler({
  query: v.object({
    email: v.string(),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    email: v.pipe(v.string(), v.metadata({ examples: ['123@test.com'] })),
    isFuturesEnabled: v.boolean(),
  }),
})

export const getSapiV1SubAccountFuturesAccountHandler = defineHandler({
  query: v.object({
    email: v.pipe(v.string(), v.metadata({ examples: ['alice@test.com'] })),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    email: v.pipe(v.string(), v.metadata({ examples: ['abc@test.com'] })),
    asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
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
})

export const getSapiV1SubAccountFuturesAccountSummaryHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    totalInitialMargin: v.pipe(v.string(), v.metadata({ examples: ['9.83137400'] })),
    totalMaintenanceMargin: v.pipe(v.string(), v.metadata({ examples: ['0.41568700'] })),
    totalMarginBalance: v.pipe(v.string(), v.metadata({ examples: ['23.03235621'] })),
    totalOpenOrderInitialMargin: v.pipe(v.string(), v.metadata({ examples: ['9.00000000'] })),
    totalPositionInitialMargin: v.pipe(v.string(), v.metadata({ examples: ['0.83137400'] })),
    totalUnrealizedProfit: v.pipe(v.string(), v.metadata({ examples: ['0.03219710'] })),
    totalWalletBalance: v.pipe(v.string(), v.metadata({ examples: ['22.15879444'] })),
    asset: v.pipe(v.string(), v.metadata({ examples: ['USD'] })),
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
        asset: v.pipe(v.string(), v.metadata({ examples: ['USD'] })),
      }),
    ),
  }),
})

export const getSapiV1SubAccountFuturesPositionRiskHandler = defineHandler({
  query: v.object({
    email: v.string(),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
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
})

export const postSapiV1SubAccountFuturesTransferHandler = defineHandler({
  query: v.object({
    email: v.string(),
    asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
    amount: v.pipe(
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
    type: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(4),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({ txnId: v.pipe(v.string(), v.metadata({ examples: ['2966662589'] })) }),
})

export const postSapiV1SubAccountMarginTransferHandler = defineHandler({
  query: v.object({
    email: v.string(),
    asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
    amount: v.pipe(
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
    type: v.pipe(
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
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({ txnId: v.pipe(v.string(), v.metadata({ examples: ['2966662589'] })) }),
})

export const postSapiV1SubAccountTransferSubToSubHandler = defineHandler({
  query: v.object({
    toEmail: v.string(),
    asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
    amount: v.pipe(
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
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({ txnId: v.pipe(v.string(), v.metadata({ examples: ['2966662589'] })) }),
})

export const postSapiV1SubAccountTransferSubToMasterHandler = defineHandler({
  query: v.object({
    asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
    amount: v.pipe(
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
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({ txnId: v.pipe(v.string(), v.metadata({ examples: ['2966662589'] })) }),
})

export const getSapiV1SubAccountTransferSubUserHistoryHandler = defineHandler({
  query: v.object({
    asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
    type: v.optional(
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
    ),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    limit: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      counterParty: v.pipe(v.string(), v.metadata({ examples: ['master'] })),
      email: v.pipe(v.string(), v.metadata({ examples: ['master@test.com'] })),
      type: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('1 for transfer in, 2 for transfer out'),
        v.metadata({ examples: [1] }),
      ),
      asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      qty: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      fromAccountType: v.pipe(v.string(), v.metadata({ examples: ['SPOT'] })),
      toAccountType: v.pipe(v.string(), v.metadata({ examples: ['SPOT'] })),
      status: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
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
        v.metadata({ examples: [11798835829] }),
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
        v.metadata({ examples: [1544433325000] }),
      ),
    }),
  ),
})

export const getSapiV1SubAccountUniversalTransferHandler = defineHandler({
  query: v.object({
    fromEmail: v.optional(v.string()),
    toEmail: v.optional(v.string()),
    clientTranId: v.optional(v.string()),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    page: v.optional(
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
    ),
    limit: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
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
        v.metadata({ examples: [11945860693] }),
      ),
      fromEmail: v.pipe(v.string(), v.metadata({ examples: ['master@test.com'] })),
      toEmail: v.pipe(v.string(), v.metadata({ examples: ['subaccount1@test.com'] })),
      asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      amount: v.pipe(v.string(), v.metadata({ examples: ['0.1'] })),
      fromAccountType: v.pipe(v.string(), v.metadata({ examples: ['SPOT'] })),
      toAccountType: v.pipe(v.string(), v.metadata({ examples: ['COIN_FUTURE'] })),
      status: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
      createTimeStamp: v.pipe(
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
        v.metadata({ examples: [1544433325000] }),
      ),
      clientTranId: v.pipe(v.string(), v.metadata({ examples: ['11945860694'] })),
    }),
  ),
})

export const postSapiV1SubAccountUniversalTransferHandler = defineHandler({
  query: v.object({
    fromEmail: v.optional(v.string()),
    toEmail: v.optional(v.string()),
    fromAccountType: v.picklist([
      'SPOT',
      'USDT_FUTURE',
      'COIN_FUTURE',
      'MARGIN',
      'ISOLATED_MARGIN',
    ]),
    toAccountType: v.picklist(['SPOT', 'USDT_FUTURE', 'COIN_FUTURE', 'MARGIN', 'ISOLATED_MARGIN']),
    clientTranId: v.optional(v.string()),
    symbol: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] }))),
    asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
    amount: v.pipe(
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
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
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
      v.metadata({ examples: [11945860693] }),
    ),
    clientTranId: v.pipe(v.string(), v.metadata({ examples: ['11945860694'] })),
  }),
})

export const getSapiV2SubAccountFuturesAccountHandler = defineHandler({
  query: v.object({
    email: v.string(),
    futuresType: v.pipe(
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
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.union([SubAccountUSDTFuturesDetailsSchema, SubAccountCOINFuturesDetailsSchema]),
})

export const getSapiV2SubAccountFuturesAccountSummaryHandler = defineHandler({
  query: v.object({
    futuresType: v.pipe(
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
    page: v.optional(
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
    ),
    limit: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.union([SubAccountUSDTFuturesSummarySchema, SubAccountCOINFuturesSummarySchema]),
})

export const getSapiV2SubAccountFuturesPositionRiskHandler = defineHandler({
  query: v.object({
    email: v.string(),
    futuresType: v.pipe(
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
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.union([
    SubAccountUSDTFuturesPositionRiskSchema,
    SubAccountCOINFuturesPositionRiskSchema,
  ]),
})

export const postSapiV1SubAccountBlvtEnableHandler = defineHandler({
  query: v.object({
    email: v.string(),
    enableBlvt: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    email: v.pipe(v.string(), v.metadata({ examples: ['123@test.com'] })),
    enableBlvt: v.boolean(),
  }),
})

export const postSapiV1ManagedSubaccountDepositHandler = defineHandler({
  query: v.object({
    toEmail: v.string(),
    asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
    amount: v.pipe(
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
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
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
      v.metadata({ examples: [66157362489] }),
    ),
  }),
})

export const getSapiV1ManagedSubaccountAssetHandler = defineHandler({
  query: v.object({
    email: v.string(),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      coin: v.pipe(v.string(), v.metadata({ examples: ['INJ'] })),
      name: v.pipe(v.string(), v.metadata({ examples: ['Injective Protocol'] })),
      totalBalance: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      availableBalance: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      inOrder: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      btcValue: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
    }),
  ),
})

export const postSapiV1ManagedSubaccountWithdrawHandler = defineHandler({
  query: v.object({
    fromEmail: v.string(),
    asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
    amount: v.pipe(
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
    transferDate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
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
      v.metadata({ examples: [66157362489] }),
    ),
  }),
})

export const getSapiV1ManagedSubaccountAccountSnapshotHandler = defineHandler({
  query: v.object({
    email: v.string(),
    type: v.pipe(v.string(), v.metadata({ examples: ['SPOT'] })),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    limit: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    code: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [200] }),
    ),
    msg: v.pipe(v.string(), v.metadata({ examples: [''] })),
    snapshotVos: v.array(
      v.object({
        data: v.object({
          balances: v.array(
            v.object({
              asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
              free: v.pipe(v.string(), v.metadata({ examples: ['0.09905021'] })),
              locked: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
            }),
          ),
          totalAssetOfBtc: v.pipe(v.string(), v.metadata({ examples: ['0.09942700'] })),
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
})

export const getSapiV1ManagedSubaccountQueryTransLogForInvestorHandler = defineHandler({
  query: v.object({
    email: v.string(),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    page: v.optional(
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
    ),
    limit: v.optional(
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
    ),
    transfers: v.optional(v.pipe(v.string(), v.metadata({ examples: ['FROM'] }))),
    transferFunctionAccountType: v.optional(v.pipe(v.string(), v.metadata({ examples: ['SPOT'] }))),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [2] }),
    ),
    managerSubTransferHistoryVos: v.array(
      v.object({
        fromEmail: v.pipe(
          v.string(),
          v.metadata({ examples: ['test_0_virtual@kq3kno9imanagedsub.com'] }),
        ),
        fromAccountType: v.pipe(v.string(), v.metadata({ examples: ['SPOT'] })),
        toEmail: v.pipe(v.string(), v.metadata({ examples: ['wdywl0lddakh@test.com'] })),
        toAccountType: v.pipe(v.string(), v.metadata({ examples: ['SPOT'] })),
        asset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        amount: v.pipe(v.string(), v.metadata({ examples: ['0.01'] })),
        scheduledData: v.pipe(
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
          v.metadata({ examples: [1626144956000] }),
        ),
        createTime: v.pipe(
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
          v.metadata({ examples: [1626144956000] }),
        ),
        status: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
        tranId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [91077779] })),
      }),
    ),
  }),
})

export const getSapiV1ManagedSubaccountQueryTransLogForTradeParentHandler = defineHandler({
  query: v.object({
    email: v.string(),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    page: v.optional(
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
    ),
    limit: v.optional(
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
    ),
    transfers: v.optional(v.pipe(v.string(), v.metadata({ examples: ['FROM'] }))),
    transferFunctionAccountType: v.optional(v.pipe(v.string(), v.metadata({ examples: ['SPOT'] }))),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [2] }),
    ),
    managerSubTransferHistoryVos: v.array(
      v.object({
        fromEmail: v.pipe(
          v.string(),
          v.metadata({ examples: ['test_0_virtual@kq3kno9imanagedsub.com'] }),
        ),
        fromAccountType: v.pipe(v.string(), v.metadata({ examples: ['SPOT'] })),
        toEmail: v.pipe(v.string(), v.metadata({ examples: ['wdywl0lddakh@test.com'] })),
        toAccountType: v.pipe(v.string(), v.metadata({ examples: ['SPOT'] })),
        asset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        amount: v.pipe(v.string(), v.metadata({ examples: ['0.01'] })),
        scheduledData: v.pipe(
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
          v.metadata({ examples: [1626144956000] }),
        ),
        createTime: v.pipe(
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
          v.metadata({ examples: [1626144956000] }),
        ),
        status: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
        tranId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [91077779] })),
      }),
    ),
  }),
})

export const getSapiV1ManagedSubaccountFetchFutureAssetHandler = defineHandler({
  query: v.object({
    email: v.string(),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    code: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [200] }),
    ),
    message: v.pipe(v.string(), v.metadata({ examples: ['OK'] })),
    snapshotVos: v.array(
      v.object({
        type: v.pipe(v.string(), v.metadata({ examples: ['FUTURES'] })),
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
          v.metadata({ examples: [1626400907000] }),
        ),
        data: v.object({
          assets: v.array(
            v.object({
              asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
              marginBalance: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [100] }),
              ),
              walletBalance: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [100] }),
              ),
            }),
          ),
          position: v.array(
            v.object({
              symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
              entryPrice: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [17000] }),
              ),
              markPrice: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [17000] }),
              ),
              positionAmt: v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.metadata({ examples: [0.1] }),
              ),
            }),
          ),
        }),
      }),
    ),
  }),
})

export const getSapiV1ManagedSubaccountMarginAssetHandler = defineHandler({
  query: v.object({
    email: v.string(),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    marginLevel: v.pipe(v.string(), v.metadata({ examples: ['999'] })),
    totalAssetOfBtc: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
    totalLiabilityOfBtc: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
    totalNetAssetOfBtc: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
    userAssets: v.array(
      v.object({
        asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        borrowed: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
        free: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
        interest: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
        locked: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
        netAsset: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      }),
    ),
  }),
})

export const getSapiV1ManagedSubaccountInfoHandler = defineHandler({
  query: v.object({
    email: v.string(),
    page: v.optional(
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
    ),
    limit: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
    managerSubUserInfoVoList: v.array(
      v.object({
        rootUserId: v.pipe(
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
          v.metadata({ examples: [1000138475670] }),
        ),
        managersubUserId: v.pipe(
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
          v.metadata({ examples: [1000137842513] }),
        ),
        bindParentUserId: v.pipe(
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
          v.metadata({ examples: [1000138475669] }),
        ),
        email: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['test_0_virtual@kq3kno9imanagedsub.com'] })),
        ),
        insertTimeStamp: v.pipe(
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
          v.metadata({ examples: [1678435149000] }),
        ),
        bindParentEmail: v.pipe(v.string(), v.metadata({ examples: ['wdyw8xsh8pey@test.com'] })),
        isSubUserEnabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        isUserActive: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        isMarginEnabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        isFutureEnabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        isSignedLVTRiskAgreement: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      }),
    ),
  }),
})

export const getSapiV1ManagedSubaccountDepositAddressHandler = defineHandler({
  query: v.object({
    email: v.string(),
    coin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
    network: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    coin: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
    address: v.pipe(
      v.string(),
      v.metadata({ examples: ['0x206c22d833bb0bb2102da6b7c7d4c3eb14bcf73d'] }),
    ),
    tag: v.string(),
    url: v.pipe(
      v.string(),
      v.metadata({
        examples: ['https://etherscan.io/address/0x206c22d833bb0bb2102da6b7c7d4c3eb14bcf73d'],
      }),
    ),
  }),
})

export const getSapiV1ManagedSubaccountQueryTransLogHandler = defineHandler({
  query: v.object({
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    page: v.optional(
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
    ),
    limit: v.optional(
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
    ),
    transfers: v.picklist(['FROM', 'TO']),
    transferFunctionAccountType: v.picklist([
      'SPOT',
      'MARGIN',
      'ISOLATED_MARGIN',
      'USDT_FUTURE',
      'COIN_FUTURE',
    ]),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
    managerSubTransferHistoryVos: v.array(
      v.object({
        fromEmail: v.pipe(
          v.string(),
          v.metadata({ examples: ['test_0_virtual@kq3kno9imanagedsub.com'] }),
        ),
        fromAccountType: v.pipe(v.string(), v.metadata({ examples: ['SPOT'] })),
        toEmail: v.pipe(v.string(), v.metadata({ examples: ['wdywl0lddakh@test.com'] })),
        toAccountType: v.pipe(v.string(), v.metadata({ examples: ['SPOT'] })),
        asset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        amount: v.pipe(v.string(), v.metadata({ examples: ['0.01'] })),
        scheduledData: v.pipe(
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
          v.metadata({ examples: [1679416673000] }),
        ),
        createTime: v.pipe(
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
          v.metadata({ examples: [1679416673000] }),
        ),
        status: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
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
          v.metadata({ examples: [91077779] }),
        ),
      }),
    ),
  }),
})

export const getSapiV1SubAccountSubAccountApiIpRestrictionHandler = defineHandler({
  query: v.object({
    email: v.string(),
    subAccountApiKey: v.string(),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    ipRestrict: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
    ipList: v.pipe(v.array(v.string()), v.metadata({ examples: [['69.210.67.14', '8.34.21.10']] })),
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
      v.metadata({ examples: [1636369557189] }),
    ),
    apiKey: v.pipe(
      v.string(),
      v.metadata({ examples: ['k5V49ldtn4tszj6W3hystegdfvmGbqDzjmkCtpTvC0G74WhK7yd4rfCTo4lShf'] }),
    ),
  }),
})

export const deleteSapiV1SubAccountSubAccountApiIpRestrictionIpListHandler = defineHandler({
  query: v.object({
    email: v.string(),
    subAccountApiKey: v.string(),
    ipAddress: v.optional(v.string()),
    thirdPartyName: v.optional(v.string()),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    ipRestrict: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
    ipList: v.pipe(
      v.array(v.string()),
      v.metadata({ examples: [['69.210.67.14', 'thirdPartyName']] }),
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
      v.metadata({ examples: [1636369557189] }),
    ),
    apiKey: v.pipe(
      v.string(),
      v.metadata({ examples: ['k5V49ldtn4tszj6W3hystegdfvmGbqDzjmkCtpTvC0G74WhK7yd4rfCTo4lShf'] }),
    ),
  }),
})

export const getSapiV1SubAccountTransactionStatisticsHandler = defineHandler({
  query: v.object({
    email: v.string(),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    recent30BtcTotal: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
    recent30BtcFuturesTotal: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
    recent30BtcMarginTotal: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
    recent30BusdTotal: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
    recent30BusdFuturesTotal: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
    recent30BusdMarginTotal: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
    tradeInfoVos: v.array(
      v.partial(
        v.object({
          userId: v.pipe(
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
            v.metadata({ examples: [1000138138384] }),
          ),
          btc: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [0] }),
          ),
          btcFutures: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [0] }),
          ),
          btcMargin: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [0] }),
          ),
          busd: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [0] }),
          ),
          busdFutures: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [0] }),
          ),
          busdMargin: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [0] }),
          ),
          date: v.pipe(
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
            v.metadata({ examples: [1676851200000] }),
          ),
        }),
      ),
    ),
  }),
})

export const postSapiV1SubAccountEoptionsEnableHandler = defineHandler({
  query: v.object({
    email: v.string(),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    email: v.pipe(v.string(), v.metadata({ examples: ['alice@test.com'] })),
    isEOptionsEnabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  }),
})

export const postSapiV2SubAccountSubAccountApiIpRestrictionHandler = defineHandler({
  query: v.object({
    email: v.string(),
    subAccountApiKey: v.string(),
    status: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
    thirdPartyName: v.optional(v.string()),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    status: v.pipe(v.string(), v.metadata({ examples: ['2'] })),
    ipList: v.pipe(
      v.array(v.string()),
      v.metadata({ examples: [['69.210.67.14', '8.34.21.10', 'thirdPartyName']] }),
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
      v.metadata({ examples: [1636369557189] }),
    ),
    apiKey: v.pipe(
      v.string(),
      v.metadata({ examples: ['k5V49ldtn4tszj6W3hystegdfvmGbqDzjmkCtpTvC0G74WhK7yd4rfCTo4lShf'] }),
    ),
  }),
})

export const getSapiV4SubAccountAssetsHandler = defineHandler({
  query: v.object({
    email: v.string(),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    balances: v.array(
      v.object({
        asset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        free: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
        locked: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      }),
    ),
  }),
})

export const putSapiV1UserDataStreamHandler = defineHandler({
  query: v.partial(
    v.object({
      listenKey: v.pipe(
        v.string(),
        v.metadata({
          examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'],
        }),
      ),
    }),
  ),
  response: v.object({}),
})

export const postSapiV1UserDataStreamHandler = defineHandler({
  response: v.object({
    listenKey: v.pipe(
      v.string(),
      v.metadata({
        examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'],
      }),
    ),
  }),
})

export const deleteSapiV1UserDataStreamHandler = defineHandler({
  query: v.partial(
    v.object({
      listenKey: v.pipe(
        v.string(),
        v.metadata({
          examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'],
        }),
      ),
    }),
  ),
  response: v.object({}),
})

export const putSapiV1UserDataStreamIsolatedHandler = defineHandler({
  query: v.partial(
    v.object({
      listenKey: v.pipe(
        v.string(),
        v.metadata({
          examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'],
        }),
      ),
    }),
  ),
  response: v.object({}),
})

export const postSapiV1UserDataStreamIsolatedHandler = defineHandler({
  response: v.object({
    listenKey: v.pipe(
      v.string(),
      v.metadata({ examples: ['T3ee22BIYuWqmvne0HNq2A2WsFlEtLhvWCtItw6ffhhdmjifQ2tRbuKkTHhr'] }),
    ),
  }),
})

export const deleteSapiV1UserDataStreamIsolatedHandler = defineHandler({
  query: v.partial(
    v.object({
      listenKey: v.pipe(
        v.string(),
        v.metadata({
          examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'],
        }),
      ),
    }),
  ),
  response: v.object({}),
})

export const getSapiV1FiatOrdersHandler = defineHandler({
  query: v.object({
    transactionType: v.pipe(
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
    beginTime: v.optional(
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
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    page: v.optional(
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
    ),
    rows: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    code: v.pipe(v.string(), v.metadata({ examples: ['000000'] })),
    message: v.pipe(v.string(), v.metadata({ examples: ['success'] })),
    data: v.array(
      v.object({
        orderNo: v.pipe(
          v.string(),
          v.metadata({ examples: ['7d76d611-0568-4f43-afb6-24cac7767365'] }),
        ),
        fiatCurrency: v.pipe(v.string(), v.metadata({ examples: ['BRL'] })),
        indicatedAmount: v.pipe(v.string(), v.metadata({ examples: ['10.00'] })),
        amount: v.pipe(v.string(), v.metadata({ examples: ['10.00'] })),
        totalFee: v.pipe(v.string(), v.metadata({ examples: ['0.00'] })),
        method: v.pipe(v.string(), v.metadata({ examples: ['BankAccount'] })),
        status: v.pipe(
          v.string(),
          v.description(
            'Processing, Failed, Successful, Finished, Refunding, Refunded, Refund Failed, Order Partial credit Stopped',
          ),
          v.metadata({ examples: ['Expired'] }),
        ),
        createTime: v.pipe(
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
          v.metadata({ examples: [1626144956000] }),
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
          v.metadata({ examples: [1626400907000] }),
        ),
      }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
    success: v.boolean(),
  }),
})

export const getSapiV1FiatPaymentsHandler = defineHandler({
  query: v.object({
    transactionType: v.pipe(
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
    beginTime: v.optional(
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
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    page: v.optional(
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
    ),
    rows: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    code: v.pipe(v.string(), v.metadata({ examples: ['000000'] })),
    message: v.pipe(v.string(), v.metadata({ examples: ['success'] })),
    data: v.array(
      v.object({
        orderNo: v.pipe(v.string(), v.metadata({ examples: ['353fca443f06466db0c4dc89f94f027a'] })),
        sourceAmount: v.pipe(
          v.string(),
          v.description('Fiat trade amount'),
          v.metadata({ examples: ['20.00'] }),
        ),
        fiatCurrency: v.pipe(
          v.string(),
          v.description('Fiat token'),
          v.metadata({ examples: ['EUR'] }),
        ),
        obtainAmount: v.pipe(
          v.string(),
          v.description('Crypto trade amount'),
          v.metadata({ examples: ['4.462'] }),
        ),
        cryptoCurrency: v.pipe(
          v.string(),
          v.description('Crypto token'),
          v.metadata({ examples: ['LUNA'] }),
        ),
        totalFee: v.pipe(v.string(), v.description('Trade fee'), v.metadata({ examples: ['0.2'] })),
        price: v.pipe(v.string(), v.metadata({ examples: ['4.437472'] })),
        status: v.pipe(
          v.string(),
          v.description('Processing, Completed, Failed, Refunded'),
          v.metadata({ examples: ['Failed'] }),
        ),
        createTime: v.pipe(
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
          v.metadata({ examples: [1624529919000] }),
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
          v.metadata({ examples: [1624529919000] }),
        ),
      }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
    success: v.boolean(),
  }),
})

export const getSapiV1LendingProjectListHandler = defineHandler({
  query: v.object({
    asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
    type: v.picklist(['ACTIVITY', 'CUSTOMIZED_FIXED']),
    status: v.optional(v.picklist(['ALL', 'SUBSCRIBABLE', 'UNSUBSCRIBABLE'])),
    isSortAsc: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    sortBy: v.optional(v.picklist(['START_TIME', 'LOT_SIZE', 'INTEREST_RATE', 'DURATION'])),
    current: v.optional(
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
    ),
    size: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
      displayPriority: v.pipe(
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
      duration: v.pipe(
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
        v.metadata({ examples: [90] }),
      ),
      interestPerLot: v.pipe(v.string(), v.metadata({ examples: ['1.35810000'] })),
      interestRate: v.pipe(v.string(), v.metadata({ examples: ['0.05510000'] })),
      lotSize: v.pipe(v.string(), v.metadata({ examples: ['100.00000000'] })),
      lotsLowLimit: v.pipe(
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
      lotsPurchased: v.pipe(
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
        v.metadata({ examples: [74155] }),
      ),
      lotsUpLimit: v.pipe(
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
        v.metadata({ examples: [80000] }),
      ),
      maxLotsPerUser: v.pipe(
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
        v.metadata({ examples: [2000] }),
      ),
      needKyc: v.boolean(),
      projectId: v.pipe(v.string(), v.metadata({ examples: ['CUSDT90DAYSS001'] })),
      projectName: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
      status: v.pipe(v.string(), v.metadata({ examples: ['PURCHASING'] })),
      type: v.pipe(v.string(), v.metadata({ examples: ['CUSTOMIZED_FIXED'] })),
      withAreaLimitation: v.boolean(),
    }),
  ),
})

export const postSapiV1LendingCustomizedFixedPurchaseHandler = defineHandler({
  query: v.object({
    projectId: v.string(),
    lot: v.string(),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({ purchaseId: v.pipe(v.string(), v.metadata({ examples: ['18356'] })) }),
})

export const getSapiV1LendingProjectPositionListHandler = defineHandler({
  query: v.object({
    asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
    projectId: v.optional(v.string()),
    status: v.optional(v.picklist(['ALL', 'SUBSCRIBABLE', 'UNSUBSCRIBABLE'])),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
      canTransfer: v.boolean(),
      createTimestamp: v.pipe(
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
        v.metadata({ examples: [1587010770000] }),
      ),
      duration: v.pipe(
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
        v.metadata({ examples: [14] }),
      ),
      endTime: v.pipe(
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
        v.metadata({ examples: [1588291200000] }),
      ),
      interest: v.pipe(v.string(), v.metadata({ examples: ['0.19950000'] })),
      interestRate: v.pipe(v.string(), v.metadata({ examples: ['0.05201250'] })),
      lot: v.pipe(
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
      positionId: v.pipe(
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
        v.metadata({ examples: [51724] }),
      ),
      principal: v.pipe(v.string(), v.metadata({ examples: ['100.00000000'] })),
      projectId: v.pipe(v.string(), v.metadata({ examples: ['CUSDT14DAYSS001'] })),
      projectName: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
      purchaseTime: v.pipe(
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
        v.metadata({ examples: [1587010771000] }),
      ),
      redeemDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        v.metadata({ examples: ['2020-05-01'] }),
      ),
      startTime: v.pipe(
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
        v.metadata({ examples: [1587081600000] }),
      ),
      status: v.pipe(v.string(), v.metadata({ examples: ['HOLDING'] })),
      type: v.pipe(v.string(), v.metadata({ examples: ['CUSTOMIZED_FIXED'] })),
    }),
  ),
})

export const postSapiV1LendingPositionChangedHandler = defineHandler({
  query: v.object({
    projectId: v.string(),
    lot: v.string(),
    positionId: v.optional(v.string()),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    dailyPurchaseId: v.pipe(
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
      v.metadata({ examples: [862290] }),
    ),
    success: v.boolean(),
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
      v.metadata({ examples: [1577233578000] }),
    ),
  }),
})

export const getSapiV1MiningPubAlgoListHandler = defineHandler({
  response: v.object({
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
      v.metadata({ examples: [0] }),
    ),
    msg: v.pipe(v.string(), v.metadata({ examples: [''] })),
    data: v.array(
      v.object({
        algoName: v.pipe(v.string(), v.metadata({ examples: ['sha256'] })),
        algoId: v.pipe(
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
        poolIndex: v.pipe(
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
        unit: v.pipe(v.string(), v.metadata({ examples: ['h/s'] })),
      }),
    ),
  }),
})

export const getSapiV1MiningPubCoinListHandler = defineHandler({
  response: v.object({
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
      v.metadata({ examples: [0] }),
    ),
    msg: v.pipe(v.string(), v.metadata({ examples: [''] })),
    data: v.array(
      v.object({
        coinName: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        coinId: v.pipe(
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
        poolIndex: v.pipe(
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
        algoId: v.pipe(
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
        algoName: v.pipe(v.string(), v.metadata({ examples: ['sha256'] })),
      }),
    ),
  }),
})

export const getSapiV1MiningWorkerDetailHandler = defineHandler({
  query: v.object({
    algo: v.string(),
    userName: v.string(),
    workerName: v.string(),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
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
      v.metadata({ examples: [0] }),
    ),
    msg: v.pipe(v.string(), v.metadata({ examples: [''] })),
    data: v.array(
      v.object({
        workerName: v.pipe(
          v.string(),
          v.description('Mining Account name'),
          v.metadata({ examples: ['bhdc1.16A10404B'] }),
        ),
        type: v.pipe(
          v.string(),
          v.description('Type of hourly hashrate'),
          v.metadata({ examples: ['H_hashrate'] }),
        ),
        hashrateDatas: v.array(
          v.object({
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
              v.metadata({ examples: [1587902400000] }),
            ),
            hashrate: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
            reject: v.pipe(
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
              v.description('Rejection Rate'),
              v.metadata({ examples: [0] }),
            ),
          }),
        ),
      }),
    ),
  }),
})

export const getSapiV1MiningWorkerListHandler = defineHandler({
  query: v.object({
    algo: v.string(),
    userName: v.string(),
    pageIndex: v.optional(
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
    ),
    sort: v.optional(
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
    ),
    sortColumn: v.optional(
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
    ),
    workerStatus: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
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
      v.metadata({ examples: [0] }),
    ),
    msg: v.pipe(v.string(), v.metadata({ examples: [''] })),
    data: v.object({
      workerDatas: v.array(
        v.object({
          workerId: v.pipe(v.string(), v.metadata({ examples: ['1420554439452400131'] })),
          workerName: v.pipe(v.string(), v.metadata({ examples: ['2X73'] })),
          status: v.pipe(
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
            v.description('Status：1 valid, 2 invalid, 3 no longer valid'),
            v.metadata({ examples: [3] }),
          ),
          hashRate: v.pipe(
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
            v.description('Real-time rate'),
            v.metadata({ examples: [0] }),
          ),
          dayHashRate: v.pipe(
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
            v.description('24H Hashrate'),
            v.metadata({ examples: [0] }),
          ),
          rejectRate: v.pipe(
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
            v.description('Real-time Rejection Rate'),
            v.metadata({ examples: [0] }),
          ),
          lastShareTime: v.pipe(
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
            v.description('Last submission time'),
            v.metadata({ examples: [1587712919000] }),
          ),
        }),
      ),
      totalNum: v.pipe(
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
        v.metadata({ examples: [18530] }),
      ),
      pageSize: v.pipe(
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
        v.metadata({ examples: [20] }),
      ),
    }),
  }),
})

export const getSapiV1MiningPaymentListHandler = defineHandler({
  query: v.object({
    algo: v.string(),
    userName: v.string(),
    coin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
    startDate: v.optional(v.string()),
    endDate: v.optional(v.string()),
    pageIndex: v.optional(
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
    ),
    pageSize: v.optional(v.string()),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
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
      v.metadata({ examples: [0] }),
    ),
    msg: v.pipe(v.string(), v.metadata({ examples: [''] })),
    data: v.object({
      accountProfits: v.array(
        v.object({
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
            v.description('Mining date'),
            v.metadata({ examples: [1586188800000] }),
          ),
          type: v.pipe(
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
            v.description(
              '0:Mining Wallet,5:Mining Address,7:Pool Savings,8:Transferred,31:Income Transfer ,32:Hashrate Resale-Mining Wallet 33:Hashrate Resale-Pool Savings',
            ),
            v.metadata({ examples: [31] }),
          ),
          hashTransfer: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Transferred Hashrate'),
            v.metadata({ examples: [null] }),
          ),
          transferAmount: v.pipe(
            v.number(),
            v.description('Transferred Income'),
            v.metadata({ examples: [null] }),
          ),
          dayHashRate: v.pipe(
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
            v.description('Daily Hashrate'),
            v.metadata({ examples: [129129903378244] }),
          ),
          profitAmount: v.pipe(
            v.number(),
            v.description('Earnings Amount'),
            v.metadata({ examples: [8.6083060304] }),
          ),
          coinName: v.pipe(
            v.string(),
            v.description('Coin Type'),
            v.metadata({ examples: ['BTC'] }),
          ),
          status: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Status：0:Unpaid, 1:Paying  2：Paid'),
            v.metadata({ examples: [2] }),
          ),
        }),
      ),
      totalNum: v.pipe(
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
        v.description('Total Rows'),
        v.metadata({ examples: [3] }),
      ),
      pageSize: v.pipe(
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
        v.description('Rows per page'),
        v.metadata({ examples: [20] }),
      ),
    }),
  }),
})

export const getSapiV1MiningPaymentOtherHandler = defineHandler({
  query: v.object({
    algo: v.string(),
    userName: v.string(),
    coin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
    startDate: v.optional(v.string()),
    endDate: v.optional(v.string()),
    pageIndex: v.optional(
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
    ),
    pageSize: v.optional(v.string()),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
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
      v.metadata({ examples: [0] }),
    ),
    msg: v.pipe(v.string(), v.metadata({ examples: [''] })),
    data: v.object({
      otherProfits: v.array(
        v.object({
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
            v.description('Mining date'),
            v.metadata({ examples: [1607443200000] }),
          ),
          coinName: v.pipe(
            v.string(),
            v.description('Coin Name'),
            v.metadata({ examples: ['BTC'] }),
          ),
          type: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              '1: Merged Mining, 2: Activity Bonus, 3:Rebate 4:Smart Pool 6:Income Transfer 7:Pool Savings',
            ),
            v.metadata({ examples: [4] }),
          ),
          profitAmount: v.pipe(v.number(), v.metadata({ examples: [0.0011859] })),
          status: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('0:Unpaid, 1:Paying  2：Paid'),
            v.metadata({ examples: [2] }),
          ),
        }),
      ),
      totalNum: v.pipe(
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
        v.description('Total Rows'),
        v.metadata({ examples: [3] }),
      ),
      pageSize: v.pipe(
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
        v.description('Rows per page'),
        v.metadata({ examples: [20] }),
      ),
    }),
  }),
})

export const getSapiV1MiningHashTransferConfigDetailsListHandler = defineHandler({
  query: v.object({
    pageIndex: v.optional(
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
    ),
    pageSize: v.optional(v.string()),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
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
      v.metadata({ examples: [0] }),
    ),
    msg: v.pipe(v.string(), v.metadata({ examples: [''] })),
    data: v.object({
      configDetails: v.array(
        v.object({
          configId: v.pipe(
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
            v.description('Mining ID'),
            v.metadata({ examples: [168] }),
          ),
          poolUsername: v.pipe(
            v.string(),
            v.description('Transfer out of subaccount'),
            v.metadata({ examples: ['123'] }),
          ),
          toPoolUsername: v.pipe(
            v.string(),
            v.description('Transfer into subaccount'),
            v.metadata({ examples: ['user1'] }),
          ),
          algoName: v.pipe(
            v.string(),
            v.description('Transfer algorithm'),
            v.metadata({ examples: ['Ethash'] }),
          ),
          hashRate: v.pipe(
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
            v.description('Transferred Hashrate quantity'),
            v.metadata({ examples: [5000000] }),
          ),
          startDay: v.pipe(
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
            v.description('Start date'),
            v.metadata({ examples: [20201210] }),
          ),
          endDay: v.pipe(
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
            v.description('End date'),
            v.metadata({ examples: [20210405] }),
          ),
          status: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('0 Processing, 1：Cancelled, 2：Terminated '),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
      totalNum: v.pipe(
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
        v.metadata({ examples: [21] }),
      ),
      pageSize: v.pipe(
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
    }),
  }),
})

export const getSapiV1MiningHashTransferProfitDetailsHandler = defineHandler({
  query: v.object({
    configId: v.string(),
    userName: v.string(),
    pageIndex: v.optional(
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
    ),
    pageSize: v.optional(v.string()),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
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
      v.metadata({ examples: [0] }),
    ),
    msg: v.pipe(v.string(), v.metadata({ examples: [''] })),
    data: v.object({
      profitTransferDetails: v.array(
        v.object({
          poolUsername: v.pipe(
            v.string(),
            v.description('Transfer out of sub-account'),
            v.metadata({ examples: ['test4001'] }),
          ),
          toPoolUsername: v.pipe(
            v.string(),
            v.description('Transfer into subaccount'),
            v.metadata({ examples: ['pop'] }),
          ),
          algoName: v.pipe(
            v.string(),
            v.description('Transfer algorithm'),
            v.metadata({ examples: ['sha256'] }),
          ),
          hashRate: v.pipe(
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
            v.description('Transferred Hashrate quantity'),
            v.metadata({ examples: [200000000000] }),
          ),
          day: v.pipe(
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
            v.description('Transfer date'),
            v.metadata({ examples: [20201213] }),
          ),
          amount: v.pipe(
            v.number(),
            v.description('Transfer income'),
            v.metadata({ examples: [0.2256872] }),
          ),
          coinName: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        }),
      ),
      totalNum: v.pipe(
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
        v.metadata({ examples: [8] }),
      ),
      pageSize: v.pipe(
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
    }),
  }),
})

export const postSapiV1MiningHashTransferConfigHandler = defineHandler({
  query: v.object({
    userName: v.string(),
    algo: v.string(),
    startDate: v.optional(v.string()),
    endDate: v.optional(v.string()),
    toPoolUser: v.string(),
    hashRate: v.string(),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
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
      v.metadata({ examples: [0] }),
    ),
    msg: v.pipe(v.string(), v.metadata({ examples: [''] })),
    data: v.pipe(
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
      v.description('Mining Account'),
      v.metadata({ examples: [171] }),
    ),
  }),
})

export const postSapiV1MiningHashTransferConfigCancelHandler = defineHandler({
  query: v.object({
    configId: v.string(),
    userName: v.string(),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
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
      v.metadata({ examples: [0] }),
    ),
    msg: v.pipe(v.string(), v.metadata({ examples: [''] })),
    data: v.boolean(),
  }),
})

export const getSapiV1MiningStatisticsUserStatusHandler = defineHandler({
  query: v.object({
    algo: v.string(),
    userName: v.string(),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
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
      v.metadata({ examples: [0] }),
    ),
    msg: v.pipe(v.string(), v.metadata({ examples: [''] })),
    data: v.object({
      fifteenMinHashRate: v.pipe(
        v.string(),
        v.metadata({ examples: ['457835490067496409.00000000'] }),
      ),
      dayHashRate: v.pipe(v.string(), v.metadata({ examples: ['214289268068874127.65000000'] })),
      validNum: v.pipe(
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
      invalidNum: v.pipe(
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
        v.metadata({ examples: [17562] }),
      ),
      profitToday: v.object({
        BTC: v.pipe(v.string(), v.metadata({ examples: ['0.00314332'] })),
        BSV: v.pipe(v.string(), v.metadata({ examples: ['56.17055953'] })),
        BCH: v.pipe(v.string(), v.metadata({ examples: ['106.61586001'] })),
      }),
      profitYesterday: v.object({
        BTC: v.pipe(v.string(), v.metadata({ examples: ['0.00314332'] })),
        BSV: v.pipe(v.string(), v.metadata({ examples: ['56.17055953'] })),
        BCH: v.pipe(v.string(), v.metadata({ examples: ['106.61586001'] })),
      }),
      userName: v.pipe(v.string(), v.metadata({ examples: ['test'] })),
      unit: v.pipe(v.string(), v.metadata({ examples: ['h/s'] })),
      algo: v.pipe(v.string(), v.metadata({ examples: ['sha256'] })),
    }),
  }),
})

export const getSapiV1MiningStatisticsUserListHandler = defineHandler({
  query: v.object({
    algo: v.string(),
    userName: v.string(),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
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
      v.metadata({ examples: [0] }),
    ),
    msg: v.pipe(v.string(), v.metadata({ examples: [''] })),
    data: v.array(
      v.object({
        type: v.pipe(v.string(), v.metadata({ examples: ['H_hashrate'] })),
        userName: v.pipe(v.string(), v.metadata({ examples: ['test'] })),
        list: v.array(
          v.object({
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
              v.metadata({ examples: [1585267200000] }),
            ),
            hashrate: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
            reject: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          }),
        ),
      }),
    ),
  }),
})

export const getSapiV1MiningPaymentUidHandler = defineHandler({
  query: v.object({
    algo: v.string(),
    startDate: v.optional(v.string()),
    endDate: v.optional(v.string()),
    pageIndex: v.optional(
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
    ),
    pageSize: v.optional(v.string()),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    code: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [0] }),
    ),
    msg: v.pipe(v.string(), v.metadata({ examples: [''] })),
    data: v.object({
      accountProfits: v.array(
        v.object({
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
            v.metadata({ examples: [1607443200000] }),
          ),
          coinName: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
          type: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('0:Referral 1:Refund 2:Rebate'),
            v.metadata({ examples: [2] }),
          ),
          puid: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('puid'),
            v.metadata({ examples: [59985472] }),
          ),
          subName: v.pipe(
            v.string(),
            v.description('Mining account'),
            v.metadata({ examples: ['vdvaghani'] }),
          ),
          amount: v.pipe(v.number(), v.metadata({ examples: [0.09186957] })),
        }),
      ),
      totalNum: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [3] }),
      ),
      pageSize: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [20] }),
      ),
    }),
  }),
})

export const getSapiV1FuturesTransferHandler = defineHandler({
  query: v.object({
    asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
    startTime: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    current: v.optional(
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
    ),
    size: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    rows: v.array(
      v.object({
        asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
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
          v.metadata({ examples: [100000001] }),
        ),
        amount: v.pipe(v.string(), v.metadata({ examples: ['40.84624400'] })),
        type: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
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
          v.metadata({ examples: [1555056425000] }),
        ),
        status: v.pipe(
          v.string(),
          v.description(
            'one of PENDING (pending to execution), CONFIRMED (successfully transfered), FAILED (execution failed, nothing happened to your account);',
          ),
          v.metadata({ examples: ['CONFIRMED'] }),
        ),
      }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
  }),
})

export const postSapiV1FuturesTransferHandler = defineHandler({
  query: v.object({
    asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
    amount: v.pipe(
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
    type: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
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
      v.metadata({ examples: [100000001] }),
    ),
  }),
})

export const getSapiV1FuturesHistDataLinkHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
    dataType: v.pipe(v.picklist(['T_DEPTH', 'S_DEPTH']), v.metadata({ examples: ['T_DEPTH'] })),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    data: v.array(
      v.object({
        day: v.pipe(v.string(), v.metadata({ examples: ['2023-06-30'] })),
        url: v.pipe(
          v.string(),
          v.metadata({
            examples: ['https://bin-prod-user-rebate-bucket.s3.ap-northeast-1.amazonaws.com/xxx'],
          }),
        ),
      }),
    ),
  }),
})

export const postSapiV1AlgoFuturesNewOrderVpHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
    positionSide: v.optional(
      v.pipe(v.picklist(['BOTH', 'LONG', 'SHORT']), v.metadata({ examples: ['BOTH'] })),
    ),
    quantity: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    urgency: v.pipe(v.picklist(['LOW', 'MEDIUM', 'HIGH']), v.metadata({ examples: ['LOW'] })),
    clientAlgoId: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['00358ce6a268403398bd34eaa36dffe7'] })),
    ),
    reduceOnly: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    limitPrice: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    clientAlgoId: v.pipe(
      v.string(),
      v.metadata({ examples: ['00358ce6a268403398bd34eaa36dffe7'] }),
    ),
    success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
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
      v.metadata({ examples: [0] }),
    ),
    msg: v.pipe(v.string(), v.metadata({ examples: ['OK'] })),
  }),
})

export const postSapiV1AlgoFuturesNewOrderTwapHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
    positionSide: v.optional(
      v.pipe(v.picklist(['BOTH', 'LONG', 'SHORT']), v.metadata({ examples: ['BOTH'] })),
    ),
    quantity: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    duration: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [300] }),
    ),
    clientAlgoId: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['00358ce6a268403398bd34eaa36dffe7'] })),
    ),
    reduceOnly: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    limitPrice: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    clientAlgoId: v.pipe(
      v.string(),
      v.metadata({ examples: ['00358ce6a268403398bd34eaa36dffe7'] }),
    ),
    success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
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
      v.metadata({ examples: [0] }),
    ),
    msg: v.pipe(v.string(), v.metadata({ examples: ['OK'] })),
  }),
})

export const deleteSapiV1AlgoFuturesOrderHandler = defineHandler({
  query: v.object({
    algoId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    algoId: v.pipe(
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
      v.metadata({ examples: [14511] }),
    ),
    success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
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
      v.metadata({ examples: [0] }),
    ),
    msg: v.pipe(v.string(), v.metadata({ examples: ['OK'] })),
  }),
})

export const getSapiV1AlgoFuturesOpenOrdersHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
    orders: v.optional(
      v.array(
        v.object({
          algoId: v.pipe(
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
            v.metadata({ examples: [14517] }),
          ),
          symbol: v.pipe(v.string(), v.metadata({ examples: ['ETHUSDT'] })),
          side: v.pipe(v.string(), v.metadata({ examples: ['SELL'] })),
          positionSide: v.pipe(v.string(), v.metadata({ examples: ['SHORT'] })),
          totalQty: v.pipe(v.string(), v.metadata({ examples: ['5.00'] })),
          executedQty: v.pipe(v.string(), v.metadata({ examples: ['0.000'] })),
          executedAmt: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
          avgPrice: v.pipe(v.string(), v.metadata({ examples: ['0.00'] })),
          clientAlgoId: v.pipe(
            v.string(),
            v.metadata({ examples: ['d7096549481642f8a0bb69e9e2e31f2e'] }),
          ),
          bookTime: v.pipe(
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
            v.metadata({ examples: [1649756817004] }),
          ),
          endTime: v.pipe(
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
          algoStatus: v.pipe(v.string(), v.metadata({ examples: ['WORKING'] })),
          algoType: v.pipe(v.string(), v.metadata({ examples: ['VP'] })),
          urgency: v.pipe(v.string(), v.metadata({ examples: ['LOW'] })),
        }),
      ),
    ),
  }),
})

export const getSapiV1AlgoFuturesHistoricalOrdersHandler = defineHandler({
  query: v.object({
    symbol: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] }))),
    side: v.optional(v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] }))),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    page: v.optional(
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
    ),
    pageSize: v.optional(v.string()),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
    orders: v.array(
      v.object({
        algoId: v.pipe(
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
          v.metadata({ examples: [14517] }),
        ),
        symbol: v.pipe(v.string(), v.metadata({ examples: ['ETHUSDT'] })),
        side: v.pipe(v.string(), v.metadata({ examples: ['SELL'] })),
        positionSide: v.pipe(v.string(), v.metadata({ examples: ['SHORT'] })),
        totalQty: v.pipe(v.string(), v.metadata({ examples: ['5.00'] })),
        executedQty: v.pipe(v.string(), v.metadata({ examples: ['0.000'] })),
        executedAmt: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
        avgPrice: v.pipe(v.string(), v.metadata({ examples: ['0.00'] })),
        clientAlgoId: v.pipe(
          v.string(),
          v.metadata({ examples: ['d7096549481642f8a0bb69e9e2e31f2e'] }),
        ),
        bookTime: v.pipe(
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
          v.metadata({ examples: [1649756817004] }),
        ),
        endTime: v.pipe(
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
          v.metadata({ examples: [1649757088101] }),
        ),
        algoStatus: v.pipe(v.string(), v.metadata({ examples: ['WORKING'] })),
        algoType: v.pipe(v.string(), v.metadata({ examples: ['VP'] })),
        urgency: v.pipe(v.string(), v.metadata({ examples: ['LOW'] })),
      }),
    ),
  }),
})

export const getSapiV1AlgoFuturesSubOrdersHandler = defineHandler({
  query: v.object({
    algoId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    page: v.optional(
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
    ),
    pageSize: v.optional(v.string()),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
    executedQty: v.pipe(v.string(), v.metadata({ examples: ['1.000'] })),
    executedAmt: v.pipe(v.string(), v.metadata({ examples: ['3229.44000000'] })),
    subOrders: v.array(
      v.object({
        algoId: v.pipe(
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
          v.metadata({ examples: [13723] }),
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
          v.metadata({ examples: [8389765519993909000] }),
        ),
        orderStatus: v.pipe(v.string(), v.metadata({ examples: ['FILLED'] })),
        executedQty: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1.000'] }))),
        executedAmt: v.pipe(v.string(), v.metadata({ examples: ['3229.44000000'] })),
        feeAmt: v.pipe(v.string(), v.metadata({ examples: ['-1.61471999'] })),
        feeAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
        bookTime: v.pipe(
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
          v.metadata({ examples: [1649756817004] }),
        ),
        avgPrice: v.pipe(v.string(), v.metadata({ examples: ['3229.44'] })),
        side: v.pipe(v.string(), v.metadata({ examples: ['SELL'] })),
        symbol: v.pipe(v.string(), v.metadata({ examples: ['ETHUSDT'] })),
        subId: v.pipe(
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
        timeInForce: v.pipe(v.string(), v.metadata({ examples: ['IMMEDIATE_OR_CANCEL'] })),
        origQty: v.pipe(v.string(), v.metadata({ examples: ['1.000'] })),
      }),
    ),
  }),
})

export const postSapiV1AlgoSpotNewOrderTwapHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
    quantity: v.pipe(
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
    duration: v.pipe(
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
    clientAlgoId: v.optional(v.string()),
    limitPrice: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    clientAlgoId: v.pipe(
      v.string(),
      v.metadata({ examples: ['65ce1630101a480b85915d7e11fd5078'] }),
    ),
    success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
    msg: v.pipe(v.string(), v.metadata({ examples: ['OK'] })),
  }),
})

export const deleteSapiV1AlgoSpotOrderHandler = defineHandler({
  query: v.object({
    algoId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1] }),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    algoId: v.pipe(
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
      v.metadata({ examples: [14511] }),
    ),
    success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
    msg: v.pipe(v.string(), v.metadata({ examples: ['OK'] })),
  }),
})

export const getSapiV1AlgoSpotOpenOrdersHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    total: v.pipe(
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
    orders: v.array(
      v.object({
        algoId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [14517] })),
        symbol: v.pipe(v.string(), v.metadata({ examples: ['ETHUSDT'] })),
        side: v.pipe(v.string(), v.metadata({ examples: ['SELL'] })),
        totalQty: v.pipe(v.string(), v.metadata({ examples: ['5.000'] })),
        executedQty: v.pipe(v.string(), v.metadata({ examples: ['0.000'] })),
        executedAmt: v.pipe(v.string(), v.metadata({ examples: ['0.000'] })),
        avgPrice: v.pipe(v.string(), v.metadata({ examples: ['0.00'] })),
        clientAlgoId: v.pipe(
          v.string(),
          v.metadata({ examples: ['d7096549481642f8a0bb69e9e2e31f2e'] }),
        ),
        bookTime: v.pipe(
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
          v.metadata({ examples: [1649756817004] }),
        ),
        endTime: v.pipe(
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
          v.metadata({ examples: [1649756817004] }),
        ),
        algoStatus: v.pipe(v.string(), v.metadata({ examples: ['WORKING'] })),
        algoType: v.pipe(v.string(), v.metadata({ examples: ['TWAP'] })),
        urgency: v.pipe(v.string(), v.metadata({ examples: ['LOW'] })),
      }),
    ),
  }),
})

export const getSapiV1AlgoSpotHistoricalOrdersHandler = defineHandler({
  query: v.object({
    symbol: v.pipe(v.string(), v.metadata({ examples: ['BNBUSDT'] })),
    side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    page: v.optional(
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
    ),
    pageSize: v.optional(v.string()),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    total: v.pipe(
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
    orders: v.array(
      v.object({
        algoId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [14517] })),
        symbol: v.pipe(v.string(), v.metadata({ examples: ['ETHUSDT'] })),
        side: v.pipe(v.string(), v.metadata({ examples: ['SELL'] })),
        totalQty: v.pipe(v.string(), v.metadata({ examples: ['5.000'] })),
        executedQty: v.pipe(v.string(), v.metadata({ examples: ['0.000'] })),
        executedAmt: v.pipe(v.string(), v.metadata({ examples: ['0.000'] })),
        avgPrice: v.pipe(v.string(), v.metadata({ examples: ['0.00'] })),
        clientAlgoId: v.pipe(
          v.string(),
          v.metadata({ examples: ['d7096549481642f8a0bb69e9e2e31f2e'] }),
        ),
        bookTime: v.pipe(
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
          v.metadata({ examples: [1649756817004] }),
        ),
        endTime: v.pipe(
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
          v.metadata({ examples: [1649756817004] }),
        ),
        algoStatus: v.pipe(v.string(), v.metadata({ examples: ['WORKING'] })),
        algoType: v.pipe(v.string(), v.metadata({ examples: ['VP'] })),
        urgency: v.pipe(v.string(), v.metadata({ examples: ['LOW'] })),
      }),
    ),
  }),
})

export const getSapiV1AlgoSpotSubOrdersHandler = defineHandler({
  query: v.object({
    algoId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    page: v.optional(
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
    ),
    pageSize: v.optional(v.string()),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    total: v.pipe(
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
    executedQty: v.pipe(v.string(), v.metadata({ examples: ['1.000'] })),
    executedAmt: v.pipe(v.string(), v.metadata({ examples: ['3229.44000000'] })),
    subOrders: v.array(
      v.object({
        algoId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [14517] })),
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
          v.metadata({ examples: [8389765519993909000] }),
        ),
        orderStatus: v.pipe(v.string(), v.metadata({ examples: ['FILLED'] })),
        executedQty: v.pipe(v.string(), v.metadata({ examples: ['0.000'] })),
        executedAmt: v.pipe(v.string(), v.metadata({ examples: ['0.000'] })),
        feeAmt: v.pipe(v.string(), v.metadata({ examples: ['-1.61471999'] })),
        feeAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
        bookTime: v.pipe(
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
          v.metadata({ examples: [1649319001964] }),
        ),
        avgPrice: v.pipe(v.string(), v.metadata({ examples: ['3229.44'] })),
        side: v.pipe(v.string(), v.metadata({ examples: ['SELL'] })),
        symbol: v.pipe(v.string(), v.metadata({ examples: ['ETHUSDT'] })),
        subId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        timeInForce: v.pipe(v.string(), v.metadata({ examples: ['IMMEDIATE_OR_CANCEL'] })),
        origQty: v.pipe(v.string(), v.metadata({ examples: ['1.000'] })),
      }),
    ),
  }),
})

export const getSapiV1PortfolioAccountHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    uniMMR: v.pipe(
      v.string(),
      v.description('Classic Portfolio margin account maintenance margin rate'),
      v.metadata({ examples: ['1.87987800'] }),
    ),
    accountEquity: v.pipe(
      v.string(),
      v.description('Account equity, unit is USD'),
      v.metadata({ examples: ['122607.35137903'] }),
    ),
    actualEquity: v.pipe(
      v.string(),
      v.description('Actual equity, unit is USD'),
      v.metadata({ examples: ['142607.35137903'] }),
    ),
    accountMaintMargin: v.pipe(
      v.string(),
      v.description('Classic Portfolio margin account maintenance margin, unit is USD'),
      v.metadata({ examples: ['23.72469206'] }),
    ),
    accountStatus: v.pipe(
      v.string(),
      v.description(
        'Classic Portfolio margin account status:"NORMAL", "MARGIN_CALL", "SUPPLY_MARGIN", "REDUCE_ONLY", "ACTIVE_LIQUIDATION", "FORCE_LIQUIDATION", "BANKRUPTED"',
      ),
      v.metadata({ examples: ['NORMAL'] }),
    ),
    accountType: v.pipe(
      v.string(),
      v.description('PM_1 for classic PM, PM_2 for PM'),
      v.metadata({ examples: ['PM_1'] }),
    ),
  }),
})

export const getSapiV1PortfolioCollateralRateHandler = defineHandler({
  response: v.array(
    v.object({
      asset: v.pipe(v.string(), v.metadata({ examples: ['USDC'] })),
      collateralRate: v.pipe(v.string(), v.metadata({ examples: ['1.0000'] })),
    }),
  ),
})

export const getSapiV2PortfolioCollateralRateHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      asset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
      collateralInfo: v.array(
        v.object({
          tierFloor: v.pipe(v.string(), v.metadata({ examples: ['0.0000'] })),
          tierCap: v.pipe(v.string(), v.metadata({ examples: ['1000.0000'] })),
          collateralRate: v.pipe(v.string(), v.metadata({ examples: ['1.0000'] })),
        }),
      ),
    }),
  ),
})

export const getSapiV1PortfolioPmLoanHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    asset: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
    amount: v.pipe(v.string(), v.metadata({ examples: ['579.45'] })),
  }),
})

export const postSapiV1PortfolioRepayHandler = defineHandler({
  query: v.object({
    from: v.optional(v.pipe(v.string(), v.metadata({ examples: ['SPOT'] }))),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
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
      v.metadata({ examples: [58203331886213500] }),
    ),
  }),
})

export const getSapiV1PortfolioInterestHistoryHandler = defineHandler({
  query: v.object({
    asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    size: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
      interest: v.pipe(v.string(), v.metadata({ examples: ['24.4440'] })),
      interestAccruedTime: v.pipe(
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
        v.metadata({ examples: [1672801339253] }),
      ),
      interestRate: v.pipe(v.string(), v.metadata({ examples: ['0.0001164'] })),
      principal: v.pipe(v.string(), v.metadata({ examples: ['210000'] })),
    }),
  ),
})

export const getSapiV1PortfolioAssetIndexPriceHandler = defineHandler({
  query: v.partial(v.object({ asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })) })),
  response: v.array(
    v.object({
      asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
      assetIndexPrice: v.pipe(v.string(), v.metadata({ examples: ['28251.9136906'] })),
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
        v.metadata({ examples: [1683518338121] }),
      ),
    }),
  ),
})

export const postSapiV1PortfolioAutoCollectionHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({ msg: v.pipe(v.string(), v.metadata({ examples: ['success'] })) }),
})

export const postSapiV1PortfolioBnbTransferHandler = defineHandler({
  query: v.object({
    transferSide: v.pipe(v.picklist(['TO_UM', 'FROM_UM']), v.metadata({ examples: ['TO_UM'] })),
    amount: v.pipe(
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
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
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
      v.metadata({ examples: [100000001] }),
    ),
  }),
})

export const getSapiV1PortfolioRepayFuturesSwitchHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({ autoRepay: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
})

export const postSapiV1PortfolioRepayFuturesSwitchHandler = defineHandler({
  query: v.object({
    autoRepay: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      v.metadata({ examples: [true] }),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({ msg: v.pipe(v.string(), v.metadata({ examples: ['success'] })) }),
})

export const postSapiV1PortfolioRepayFuturesNegativeBalanceHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({ msg: v.pipe(v.string(), v.metadata({ examples: ['success'] })) }),
})

export const getSapiV1PortfolioMarginAssetLeverageHandler = defineHandler({
  response: v.array(
    v.partial(
      v.object({
        asset: v.pipe(v.string(), v.metadata({ examples: ['USDC'] })),
        collateralRate: v.pipe(v.string(), v.metadata({ examples: ['1.0000'] })),
      }),
    ),
  ),
})

export const postSapiV1PortfolioAssetCollectionHandler = defineHandler({
  query: v.object({
    asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({ msg: v.pipe(v.string(), v.metadata({ examples: ['success'] })) }),
})

export const getSapiV1BlvtTokenInfoHandler = defineHandler({
  query: v.partial(v.object({ tokenName: v.string() })),
  response: v.array(
    v.object({
      tokenName: v.pipe(v.string(), v.metadata({ examples: ['BTCDOWN'] })),
      description: v.pipe(v.string(), v.metadata({ examples: ['3X Short Bitcoin Token'] })),
      underlying: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      tokenIssued: v.pipe(v.string(), v.metadata({ examples: ['717953.95'] })),
      basket: v.pipe(v.string(), v.metadata({ examples: ['-821.474 BTCUSDT Futures'] })),
      currentBaskets: v.array(
        v.object({
          symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
          amount: v.pipe(v.string(), v.metadata({ examples: ['-1183.984'] })),
          notionalValue: v.pipe(v.string(), v.metadata({ examples: ['-22871089.96704'] })),
        }),
      ),
      nav: v.pipe(v.string(), v.metadata({ examples: ['4.79'] })),
      realLeverage: v.pipe(v.string(), v.metadata({ examples: ['-2.316'] })),
      fundingRate: v.pipe(v.string(), v.metadata({ examples: ['0.001020'] })),
      dailyManagementFee: v.pipe(v.string(), v.metadata({ examples: ['0.0001'] })),
      purchaseFeePct: v.pipe(v.string(), v.metadata({ examples: ['0.0010'] })),
      dailyPurchaseLimit: v.pipe(v.string(), v.metadata({ examples: ['100000.00'] })),
      redeemFeePct: v.pipe(v.string(), v.metadata({ examples: ['0.0010'] })),
      dailyRedeemLimit: v.pipe(v.string(), v.metadata({ examples: ['1000000.00'] })),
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
        v.metadata({ examples: [1583127900000] }),
      ),
    }),
  ),
})

export const postSapiV1BlvtSubscribeHandler = defineHandler({
  query: v.object({
    tokenName: v.string(),
    cost: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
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
      v.metadata({ examples: [123] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('S, P, and F for "success", "pending", and "failure"'),
      v.metadata({ examples: ['S'] }),
    ),
    tokenName: v.pipe(v.string(), v.metadata({ examples: ['LINKUP'] })),
    amount: v.pipe(
      v.string(),
      v.description('subscribed token amount'),
      v.metadata({ examples: ['0.9559090500'] }),
    ),
    cost: v.pipe(
      v.string(),
      v.description('subscription cost in usdt'),
      v.metadata({ examples: ['9.99999995'] }),
    ),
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
      v.metadata({ examples: [1600249972899] }),
    ),
  }),
})

export const getSapiV1BlvtSubscribeRecordHandler = defineHandler({
  query: v.object({
    tokenName: v.optional(v.string()),
    id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    limit: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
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
      v.metadata({ examples: [1] }),
    ),
    tokenName: v.pipe(v.string(), v.metadata({ examples: ['LINKUP'] })),
    amount: v.pipe(
      v.string(),
      v.description('Subscription amount'),
      v.metadata({ examples: ['0.54216292'] }),
    ),
    nav: v.pipe(
      v.string(),
      v.description('NAV price of subscription'),
      v.metadata({ examples: ['18.42621386'] }),
    ),
    fee: v.pipe(
      v.string(),
      v.description('Subscription fee in usdt'),
      v.metadata({ examples: ['0.00999000'] }),
    ),
    totalCharge: v.pipe(
      v.string(),
      v.description('Subscription cost in usdt'),
      v.metadata({ examples: ['9.99999991'] }),
    ),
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
      v.metadata({ examples: [1599127217916] }),
    ),
  }),
})

export const postSapiV1BlvtRedeemHandler = defineHandler({
  query: v.object({
    tokenName: v.string(),
    amount: v.pipe(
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
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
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
      v.metadata({ examples: [123] }),
    ),
    status: v.pipe(
      v.string(),
      v.description('S, P, and F for "success", "pending", and "failure"'),
      v.metadata({ examples: ['S'] }),
    ),
    tokenName: v.pipe(v.string(), v.metadata({ examples: ['LINKUP'] })),
    redeemAmount: v.pipe(
      v.string(),
      v.description('Redemption token amount'),
      v.metadata({ examples: ['0.95590905'] }),
    ),
    amount: v.pipe(
      v.string(),
      v.description('Redemption value in usdt'),
      v.metadata({ examples: ['10.05022099'] }),
    ),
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
      v.metadata({ examples: [1600250279614] }),
    ),
  }),
})

export const getSapiV1BlvtRedeemRecordHandler = defineHandler({
  query: v.object({
    tokenName: v.optional(v.string()),
    id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    limit: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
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
        v.metadata({ examples: [1] }),
      ),
      tokenName: v.pipe(v.string(), v.metadata({ examples: ['LINKUP'] })),
      amount: v.pipe(
        v.string(),
        v.description('Redemption amount'),
        v.metadata({ examples: ['0.54216292'] }),
      ),
      nav: v.pipe(
        v.string(),
        v.description('NAV of redemption'),
        v.metadata({ examples: ['18.36345064'] }),
      ),
      fee: v.pipe(
        v.string(),
        v.description('Reemption fee'),
        v.metadata({ examples: ['0.00995598'] }),
      ),
      netProceed: v.pipe(
        v.string(),
        v.description('Net redemption value in usdt'),
        v.metadata({ examples: ['9.94602604'] }),
      ),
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
        v.metadata({ examples: [1599128003050] }),
      ),
    }),
  ),
})

export const getSapiV1BlvtUserLimitHandler = defineHandler({
  query: v.object({
    tokenName: v.optional(v.string()),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      tokenName: v.pipe(v.string(), v.metadata({ examples: ['LINKUP'] })),
      userDailyTotalPurchaseLimit: v.pipe(
        v.string(),
        v.description('USDT'),
        v.metadata({ examples: ['1000'] }),
      ),
      userDailyTotalRedeemLimit: v.pipe(
        v.string(),
        v.description('USDT'),
        v.metadata({ examples: ['1000'] }),
      ),
    }),
  ),
})

export const getSapiV1C2cOrderMatchListUserOrderHistoryHandler = defineHandler({
  query: v.object({
    tradeType: v.picklist(['BUY', 'SELL']),
    startTimestamp: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTimestamp: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    page: v.optional(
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
    ),
    rows: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    code: v.pipe(v.string(), v.metadata({ examples: ['000000'] })),
    message: v.pipe(v.string(), v.metadata({ examples: ['success'] })),
    data: v.array(
      v.object({
        orderNumber: v.pipe(v.string(), v.metadata({ examples: ['20219644646554779648'] })),
        advNo: v.pipe(v.string(), v.metadata({ examples: ['11218246497340923904'] })),
        tradeType: v.pipe(v.string(), v.metadata({ examples: ['SELL'] })),
        asset: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
        fiat: v.pipe(v.string(), v.metadata({ examples: ['CNY'] })),
        fiatSymbol: v.pipe(v.string(), v.metadata({ examples: ['￥'] })),
        amount: v.pipe(
          v.string(),
          v.description('Quantity (in Crypto)'),
          v.metadata({ examples: ['5000.00000000'] }),
        ),
        totalPrice: v.pipe(v.string(), v.metadata({ examples: ['33400.00000000'] })),
        unitPrice: v.pipe(
          v.string(),
          v.description('Unit Price (in Fiat)'),
          v.metadata({ examples: ['6.68'] }),
        ),
        orderStatus: v.pipe(
          v.string(),
          v.description(
            'PENDING, TRADING, BUYER_PAYED, DISTRIBUTING, COMPLETED, IN_APPEAL, CANCELLED, CANCELLED_BY_SYSTEM',
          ),
          v.metadata({ examples: ['COMPLETED'] }),
        ),
        createTime: v.pipe(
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
          v.metadata({ examples: [1619361369000] }),
        ),
        commission: v.pipe(
          v.string(),
          v.description('Transaction Fee (in Crypto)'),
          v.metadata({ examples: ['0'] }),
        ),
        counterPartNickName: v.pipe(v.string(), v.metadata({ examples: ['ab***'] })),
        advertisementRole: v.pipe(v.string(), v.metadata({ examples: ['TAKER'] })),
      }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
    success: v.boolean(),
  }),
})

export const getSapiV1LoanVipOngoingOrdersHandler = defineHandler({
  query: v.object({
    orderId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    collateralAccountId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
    collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
    current: v.optional(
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
    ),
    limit: v.optional(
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
        v.metadata({ examples: [10] }),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    rows: v.array(
      v.object({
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
          v.metadata({ examples: [100000001] }),
        ),
        loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
        totalDebt: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
        residualInterest: v.pipe(v.string(), v.metadata({ examples: ['10.27687923'] })),
        collateralAccountId: v.pipe(v.string(), v.metadata({ examples: ['12345678, 23456789'] })),
        collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB,BTC,ETH'] })),
        collateralValue: v.pipe(
          v.string(),
          v.description('locked collateral value shown in USD value'),
          v.metadata({ examples: ['25000.27565492'] }),
        ),
        totalCollateralValueAfterHaircut: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['25000.27565492'] })),
        ),
        lockedCollateralValue: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['25000.27565492'] })),
        ),
        currentLTV: v.pipe(v.string(), v.metadata({ examples: ['0.57'] })),
        expirationTime: v.pipe(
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
          v.metadata({ examples: [1575018510000] }),
        ),
        loanDate: v.pipe(v.string(), v.metadata({ examples: ['1676851200000'] })),
        loanRate: v.pipe(v.string(), v.metadata({ examples: ['0.0123'] })),
        loanTerm: v.pipe(v.string(), v.metadata({ examples: ['30days'] })),
      }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
  }),
})

export const postSapiV1LoanVipRepayHandler = defineHandler({
  query: v.object({
    orderId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    amount: v.pipe(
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
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
    repayAmount: v.pipe(v.string(), v.metadata({ examples: ['200.5'] })),
    remainingPrincipal: v.pipe(v.string(), v.metadata({ examples: ['100.5'] })),
    remainingInterest: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
    collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB,BTC,ETH'] })),
    currentLTV: v.pipe(v.string(), v.metadata({ examples: ['0.25'] })),
    repayStatus: v.pipe(
      v.string(),
      v.description('Repaid, Repaying, Failed'),
      v.metadata({ examples: ['Repaid'] }),
    ),
  }),
})

export const getSapiV1LoanVipRepayHistoryHandler = defineHandler({
  query: v.object({
    orderId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    current: v.optional(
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
    ),
    limit: v.optional(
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
        v.metadata({ examples: [10] }),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    rows: v.array(
      v.object({
        loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
        repayAmount: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
        collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB,BTC,ETH'] })),
        repayStatus: v.pipe(
          v.string(),
          v.description('Repaid, Repaying, Failed'),
          v.metadata({ examples: ['Repaid'] }),
        ),
        repayTime: v.pipe(v.string(), v.metadata({ examples: ['1575018510000'] })),
        orderId: v.pipe(v.string(), v.metadata({ examples: ['756783308056935434'] })),
      }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
  }),
})

export const getSapiV1LoanVipCollateralAccountHandler = defineHandler({
  query: v.object({
    orderId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    collateralAccountId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    rows: v.array(
      v.object({
        collateralAccountId: v.pipe(v.string(), v.metadata({ examples: ['12345678'] })),
        collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB,BTC,ETH'] })),
        collateralValue: v.pipe(
          v.string(),
          v.description('locked collateral value shown in USD value'),
          v.metadata({ examples: ['500.27565492'] }),
        ),
      }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
  }),
})

export const postSapiV1LoanVipBorrowHandler = defineHandler({
  query: v.object({
    loanAccountId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
    loanAmount: v.pipe(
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
    collateralAccountId: v.string(),
    collateralCoin: v.string(),
    isFlexibleRate: v.pipe(v.picklist(['TRUE', 'FALSE']), v.metadata({ examples: ['TRUE'] })),
    loanTerm: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    loanAccountId: v.pipe(v.string(), v.metadata({ examples: ['12345678'] })),
    requestId: v.pipe(v.string(), v.metadata({ examples: ['12345678'] })),
    loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
    isFlexibleRate: v.pipe(v.string(), v.metadata({ examples: ['No'] })),
    loanAmount: v.pipe(v.string(), v.metadata({ examples: ['100.55'] })),
    collateralAccountId: v.pipe(
      v.string(),
      v.metadata({ examples: ['12345678,12345678,12345678'] }),
    ),
    collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD,USDT,ETH'] })),
    loanTerm: v.optional(v.pipe(v.string(), v.metadata({ examples: ['30'] }))),
  }),
})

export const getSapiV1LoanVipLoanableDataHandler = defineHandler({
  query: v.object({
    loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
    vipLevel: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    rows: v.array(
      v.object({
        loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
        _flexibleDailyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.001503'] })),
        _flexibleYearlyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.548595'] })),
        _30dDailyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.000136'] })),
        _30dYearlyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.03450'] })),
        _60dDailyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.000145'] })),
        _60dYearlyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.04103'] })),
        minLimit: v.pipe(v.string(), v.metadata({ examples: ['100'] })),
        maxLimit: v.pipe(v.string(), v.metadata({ examples: ['1000000'] })),
        vipLevel: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
      }),
    ),
  }),
})

export const getSapiV1LoanVipCollateralDataHandler = defineHandler({
  query: v.object({
    collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    rows: v.array(
      v.object({
        collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
        _1stCollateralRatio: v.pipe(v.string(), v.metadata({ examples: ['100%'] })),
        _1stCollateralRange: v.pipe(v.string(), v.metadata({ examples: ['1-10000000'] })),
        _2ndCollateralRatio: v.pipe(v.string(), v.metadata({ examples: ['80%'] })),
        _2ndCollateralRange: v.pipe(v.string(), v.metadata({ examples: ['10000000-100000000'] })),
        _3rdCollateralRatio: v.pipe(v.string(), v.metadata({ examples: ['60%'] })),
        _3rdCollateralRange: v.pipe(v.string(), v.metadata({ examples: ['100000000-1000000000'] })),
        _4thCollateralRatio: v.pipe(v.string(), v.metadata({ examples: ['0%'] })),
        _4thCollateralRange: v.pipe(v.string(), v.metadata({ examples: ['>10000000000'] })),
      }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
  }),
})

export const getSapiV1LoanVipRequestDataHandler = defineHandler({
  query: v.object({
    current: v.optional(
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
    ),
    limit: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    rows: v.array(
      v.object({
        loanAccountId: v.pipe(v.string(), v.metadata({ examples: ['12345678'] })),
        orderId: v.pipe(v.string(), v.metadata({ examples: ['12345678'] })),
        requestId: v.pipe(v.string(), v.metadata({ examples: ['12345678'] })),
        loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        loanAmount: v.pipe(v.string(), v.metadata({ examples: ['100.5'] })),
        collateralAccountId: v.pipe(
          v.string(),
          v.metadata({ examples: ['12345678,12345678,12345678'] }),
        ),
        collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD,USDT,ETH'] })),
        loanTerm: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: ['30'] })),
        status: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: ['Repaid'] })),
      }),
    ),
  }),
})

export const getSapiV1LoanVipRequestInterestRateHandler = defineHandler({
  query: v.object({
    loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      asset: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
      flexibleDailyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.001503'] })),
      flexibleYearlyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.548595'] })),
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
        v.metadata({ examples: [1577233578000] }),
      ),
    }),
  ),
})

export const postSapiV1LoanVipRenewHandler = defineHandler({
  query: v.object({
    orderId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    loanTerm: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [30] }),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    loanAccountId: v.pipe(v.string(), v.metadata({ examples: ['12345678'] })),
    loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
    loanAmount: v.pipe(v.string(), v.metadata({ examples: ['100.55'] })),
    collateralAccountId: v.pipe(
      v.string(),
      v.metadata({ examples: ['12345677,12345678,12345679'] }),
    ),
    collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD,USDT,ETH'] })),
    loanTerm: v.pipe(v.string(), v.metadata({ examples: ['30'] })),
  }),
})

export const getSapiV1LoanIncomeHandler = defineHandler({
  query: v.object({
    asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
    type: v.optional(
      v.picklist([
        'borrowIn',
        'collateralSpent',
        'repayAmount',
        'collateralReturn',
        'addCollateral',
        'removeCollateral',
        'collateralReturnAfterLiquidation',
      ]),
    ),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    limit: v.optional(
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
        v.metadata({ examples: [20] }),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      asset: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
      type: v.pipe(v.string(), v.metadata({ examples: ['borrowIn'] })),
      amount: v.pipe(v.string(), v.metadata({ examples: ['100'] })),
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
        v.metadata({ examples: [1633771139847] }),
      ),
      tranId: v.pipe(v.string(), v.metadata({ examples: ['80423589583'] })),
    }),
  ),
})

export const postSapiV1LoanBorrowHandler = defineHandler({
  query: v.object({
    loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
    loanAmount: v.optional(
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
    ),
    collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
    collateralAmount: v.optional(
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
    ),
    loanTerm: v.pipe(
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
      v.metadata({ examples: [30] }),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
    loanAmount: v.pipe(v.string(), v.metadata({ examples: ['100.5'] })),
    collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
    collateralAmount: v.pipe(v.string(), v.metadata({ examples: ['50.5'] })),
    hourlyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.001234'] })),
    orderId: v.pipe(v.string(), v.metadata({ examples: ['100000001'] })),
  }),
})

export const getSapiV1LoanBorrowHistoryHandler = defineHandler({
  query: v.object({
    orderId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
    collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    current: v.optional(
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
    ),
    limit: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    rows: v.array(
      v.object({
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
          v.metadata({ examples: [100000001] }),
        ),
        loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
        initialLoanAmount: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
        hourlyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.000057'] })),
        loanTerm: v.pipe(v.string(), v.metadata({ examples: ['7'] })),
        collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        initialCollateralAmount: v.pipe(v.string(), v.metadata({ examples: ['49.27565492'] })),
        borrowTime: v.pipe(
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
          v.metadata({ examples: [1575018510000] }),
        ),
        status: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Accruing_Interest, Overdue, Liquidating, Repaying, Repaid, Liquidated, Pending, Failed',
            ],
          }),
        ),
      }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
  }),
})

export const getSapiV1LoanOngoingOrdersHandler = defineHandler({
  query: v.object({
    orderId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
    collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
    current: v.optional(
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
    ),
    limit: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    rows: v.array(
      v.object({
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
          v.metadata({ examples: [100000001] }),
        ),
        loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
        totalDebt: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
        residualInterest: v.pipe(v.string(), v.metadata({ examples: ['10.27687923'] })),
        collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        collateralAmount: v.pipe(v.string(), v.metadata({ examples: ['49.27565492'] })),
        currentLTV: v.pipe(v.string(), v.metadata({ examples: ['0.57'] })),
        expirationTime: v.pipe(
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
          v.metadata({ examples: [1575018510000] }),
        ),
      }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
  }),
})

export const postSapiV1LoanRepayHandler = defineHandler({
  query: v.object({
    orderId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [123456789] }),
    ),
    amount: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [100.5] }),
    ),
    type: v.optional(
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
    ),
    collateralReturn: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.union([RepaymentInfoSchema, RepaymentInfo2Schema]),
})

export const getSapiV1LoanRepayHistoryHandler = defineHandler({
  query: v.object({
    orderId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
    collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    current: v.optional(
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
    ),
    limit: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    rows: v.array(
      v.object({
        loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
        repayAmount: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
        collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        collateralUsed: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
        collateralReturn: v.pipe(v.string(), v.metadata({ examples: ['49.27565492'] })),
        repayType: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        repayStatus: v.pipe(
          v.string(),
          v.description(
            "'repayType': '1' // 1 for 'repay with borrowed coin', 2 for 'repay with collateral' 'repayStatus': 'Repaid' // Repaid, Repaying, Failed",
          ),
          v.metadata({ examples: ['Repaid'] }),
        ),
        repayTime: v.pipe(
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
          v.metadata({ examples: [1575018510000] }),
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
          v.metadata({ examples: [756783308056935400] }),
        ),
      }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
  }),
})

export const postSapiV1LoanAdjustLtvHandler = defineHandler({
  query: v.object({
    orderId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [123456789] }),
    ),
    amount: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.metadata({ examples: [100.5] }),
    ),
    direction: v.pipe(
      v.picklist(['ADDITIONAL', 'REDUCED']),
      v.metadata({ examples: ['ADDITIONAL'] }),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
    collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
    direction: v.pipe(v.string(), v.metadata({ examples: ['ADDITIONAL'] })),
    amount: v.pipe(v.string(), v.metadata({ examples: ['5.235'] })),
    currentLTV: v.pipe(v.string(), v.metadata({ examples: ['0.52'] })),
  }),
})

export const getSapiV1LoanLtvAdjustmentHistoryHandler = defineHandler({
  query: v.object({
    orderId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
    collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    current: v.optional(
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
    ),
    limit: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    rows: v.array(
      v.object({
        loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
        collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        direction: v.pipe(v.string(), v.metadata({ examples: ['ADDITIONAL'] })),
        amount: v.pipe(v.string(), v.metadata({ examples: ['5.235'] })),
        preLTV: v.pipe(v.string(), v.metadata({ examples: ['0.78'] })),
        afterLTV: v.pipe(v.string(), v.metadata({ examples: ['0.56'] })),
        adjustTime: v.pipe(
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
          v.metadata({ examples: [1575018510000] }),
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
          v.metadata({ examples: [756783308056935400] }),
        ),
      }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
  }),
})

export const getSapiV1LoanLoanableDataHandler = defineHandler({
  query: v.object({
    loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
    vipLevel: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    rows: v.array(
      v.object({
        loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
        _7dHourlyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.00000491'] })),
        _7dDailyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.000118'] })),
        _14dHourlyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.00000491'] })),
        _14dDailyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.000118'] })),
        _30dHourlyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.00000567'] })),
        _30dDailyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.000136'] })),
        _90dHourlyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.00000596'] })),
        _90dDailyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.000143'] })),
        _180dHourlyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.00000631'] })),
        _180dDailyInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.000151'] })),
        minLimit: v.pipe(v.string(), v.metadata({ examples: ['100'] })),
        maxLimit: v.pipe(v.string(), v.metadata({ examples: ['1000000'] })),
        vipLevel: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
  }),
})

export const getSapiV1LoanCollateralDataHandler = defineHandler({
  query: v.object({
    collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
    vipLevel: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    rows: v.array(
      v.object({
        collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        initialLTV: v.pipe(v.string(), v.metadata({ examples: ['0.65'] })),
        marginCallLTV: v.pipe(v.string(), v.metadata({ examples: ['0.75'] })),
        liquidationLTV: v.pipe(v.string(), v.metadata({ examples: ['0.83'] })),
        maxLimit: v.pipe(v.string(), v.metadata({ examples: ['1000000'] })),
        vipLevel: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
  }),
})

export const getSapiV1LoanRepayCollateralRateHandler = defineHandler({
  query: v.object({
    loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
    collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
    repayAmount: v.pipe(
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
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
    collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
    repayAmount: v.pipe(v.string(), v.metadata({ examples: ['1000'] })),
    rate: v.pipe(
      v.string(),
      v.description('rate of collateral coin/loan coin'),
      v.metadata({ examples: ['300.36781234'] }),
    ),
  }),
})

export const postSapiV1LoanCustomizeMarginCallHandler = defineHandler({
  query: v.object({
    orderId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
    marginCall: v.pipe(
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
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    rows: v.array(
      v.object({
        orderId: v.pipe(v.string(), v.metadata({ examples: ['100000001'] })),
        collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        preMarginCall: v.pipe(v.string(), v.metadata({ examples: ['0.8'] })),
        afterMarginCall: v.pipe(v.string(), v.metadata({ examples: ['0.7'] })),
        customizeTime: v.pipe(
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
          v.metadata({ examples: [1575018510000] }),
        ),
      }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
  }),
})

export const postSapiV2LoanFlexibleBorrowHandler = defineHandler({
  query: v.object({
    loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
    loanAmount: v.optional(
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
    ),
    collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
    collateralAmount: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
    loanAmount: v.pipe(v.string(), v.metadata({ examples: ['100.5'] })),
    collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
    collateralAmount: v.pipe(v.string(), v.metadata({ examples: ['50.5'] })),
    status: v.pipe(v.string(), v.metadata({ examples: ['Succeeds'] })),
  }),
})

export const getSapiV2LoanFlexibleOngoingOrdersHandler = defineHandler({
  query: v.object({
    loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
    collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
    current: v.optional(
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
    ),
    limit: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
    rows: v.array(
      v.object({
        loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
        totalDebt: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
        collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        collateralAmount: v.pipe(v.string(), v.metadata({ examples: ['49.27565492'] })),
        currentLTV: v.pipe(v.string(), v.metadata({ examples: ['0.57'] })),
      }),
    ),
  }),
})

export const getSapiV2LoanFlexibleBorrowHistoryHandler = defineHandler({
  query: v.object({
    loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
    collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    current: v.optional(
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
    ),
    limit: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    total: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    rows: v.array(
      v.object({
        loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
        initialLoanAmount: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
        collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        initialCollateralAmount: v.pipe(v.string(), v.metadata({ examples: ['49.27565492'] })),
        borrowTime: v.pipe(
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
          v.metadata({ examples: [1575018510000] }),
        ),
        status: v.pipe(v.string(), v.metadata({ examples: ['Succeeds'] })),
      }),
    ),
  }),
})

export const postSapiV2LoanFlexibleRepayHandler = defineHandler({
  query: v.object({
    loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
    collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
    repayAmount: v.pipe(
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
    collateralReturn: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    fullRepayment: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
    collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
    remainingDebt: v.pipe(v.string(), v.metadata({ examples: ['50.5'] })),
    remainingCollateral: v.pipe(v.string(), v.metadata({ examples: ['50.5'] })),
    fullRepayment: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    currentLTV: v.pipe(v.string(), v.metadata({ examples: ['50.5'] })),
    repayStatus: v.pipe(
      v.string(),
      v.description('Repaid, Repaying, Failed'),
      v.metadata({ examples: ['Repaid'] }),
    ),
  }),
})

export const getSapiV2LoanFlexibleRepayHistoryHandler = defineHandler({
  query: v.object({
    loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
    collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    current: v.optional(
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
    ),
    limit: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    rows: v.array(
      v.object({
        loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
        repayAmount: v.pipe(v.string(), v.metadata({ examples: ['10000'] })),
        collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        collateralReturn: v.pipe(v.string(), v.metadata({ examples: ['100'] })),
        repayStatus: v.pipe(v.string(), v.metadata({ examples: ['Repaid'] })),
        repayTime: v.pipe(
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
          v.metadata({ examples: [1575018510000] }),
        ),
      }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
  }),
})

export const postSapiV2LoanFlexibleAdjustLtvHandler = defineHandler({
  query: v.object({
    loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
    collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
    adjustmentAmount: v.pipe(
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
    direction: v.picklist(['ADDITIONAL', 'REDUCED']),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
    collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
    direction: v.pipe(v.string(), v.metadata({ examples: ['ADDITIONAL'] })),
    adjustmentAmount: v.pipe(v.string(), v.metadata({ examples: ['5.235'] })),
    currentLTV: v.pipe(v.string(), v.metadata({ examples: ['0.235'] })),
  }),
})

export const getSapiV2LoanFlexibleLtvAdjustmentHistoryHandler = defineHandler({
  query: v.object({
    loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
    collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    current: v.optional(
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
    ),
    limit: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    rows: v.array(
      v.object({
        loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        direction: v.pipe(v.string(), v.metadata({ examples: ['ADDITIONAL'] })),
        collateralAmount: v.pipe(v.string(), v.metadata({ examples: ['5.75'] })),
        preLTV: v.pipe(v.string(), v.metadata({ examples: ['0.83'] })),
        afterLTV: v.pipe(v.string(), v.metadata({ examples: ['0.5'] })),
        adjustTime: v.pipe(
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
          v.metadata({ examples: [1575018510000] }),
        ),
      }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
  }),
})

export const getSapiV2LoanFlexibleLoanableDataHandler = defineHandler({
  query: v.object({
    loanCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BUSD'] }))),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    rows: v.array(
      v.object({
        loanCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        flexibleInterestRate: v.pipe(v.string(), v.metadata({ examples: ['0.01'] })),
        flexibleMinLimit: v.pipe(v.string(), v.metadata({ examples: ['100'] })),
        flexibleMaxLimit: v.pipe(v.string(), v.metadata({ examples: ['1000000'] })),
      }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
  }),
})

export const getSapiV2LoanFlexibleCollateralDataHandler = defineHandler({
  query: v.object({
    collateralCoin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    rows: v.array(
      v.object({
        collateralCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        initialLTV: v.pipe(v.string(), v.metadata({ examples: ['0.01'] })),
        marginCallLTV: v.pipe(v.string(), v.metadata({ examples: ['0.7'] })),
        liquidationLTV: v.pipe(v.string(), v.metadata({ examples: ['0.8'] })),
        maxLimit: v.pipe(v.string(), v.metadata({ examples: ['1000000'] })),
      }),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
  }),
})

export const getSapiV1PayTransactionsHandler = defineHandler({
  query: v.object({
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    limit: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    code: v.pipe(v.string(), v.metadata({ examples: ['000000'] })),
    message: v.pipe(v.string(), v.metadata({ examples: ['success'] })),
    data: v.array(
      v.object({
        orderType: v.pipe(
          v.string(),
          v.description(
            'Enum：PAY(C2B Merchant Acquiring Payment), PAY_REFUND(C2B Merchant Acquiring Payment,refund), C2C(C2C Transfer Payment),CRYPTO_BOX(Crypto box), CRYPTO_BOX_RF(Crypto Box, refund), C2C_HOLDING(Transfer to new Binance user), C2C_HOLDING_RF(Transfer to new Binance user,refund), PAYOUT(B2C Disbursement Payment)',
          ),
          v.metadata({ examples: ['C2C'] }),
        ),
        transactionId: v.pipe(v.string(), v.metadata({ examples: ['M_P_71505104267788288'] })),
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
          v.metadata({ examples: [1610090460133] }),
        ),
        amount: v.pipe(
          v.string(),
          v.description(
            'order amount(up to 8 decimal places), positive is income, negative is expenditure',
          ),
          v.metadata({ examples: ['23.72469206'] }),
        ),
        currency: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        walletType: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        walletTypes: v.array(v.pipe(v.number(), v.integer())),
        fundsDetail: v.array(
          v.pipe(
            v.object({ currency: v.string(), amount: v.string() }),
            v.metadata({
              examples: [
                [
                  { currency: 'USDT', amount: '1.2' },
                  { currency: 'ETH', amount: '0.0001' },
                ],
              ],
            }),
          ),
        ),
        payerInfo: v.object({
          name: v.pipe(v.string(), v.metadata({ examples: ['Jack'] })),
          type: v.pipe(v.string(), v.metadata({ examples: ['USER'] })),
          binanceId: v.pipe(v.string(), v.metadata({ examples: ['12345678'] })),
          accountId: v.pipe(v.string(), v.metadata({ examples: ['67736251'] })),
        }),
        receiverInfo: v.object({
          name: v.pipe(v.string(), v.metadata({ examples: ['Alan'] })),
          type: v.pipe(v.string(), v.metadata({ examples: ['MERCHANT'] })),
          email: v.pipe(v.string(), v.metadata({ examples: ['alan@test.com'] })),
          binanceId: v.pipe(v.string(), v.metadata({ examples: ['34355667'] })),
          accountId: v.pipe(v.string(), v.metadata({ examples: ['21326891'] })),
          countryCode: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
          phoneNumber: v.pipe(v.string(), v.metadata({ examples: ['8057651210'] })),
          mobileCode: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
          extend: v.optional(
            v.array(
              v.object({
                institutionName: v.string(),
                cardNumber: v.string(),
                digitalWalletId: v.string(),
              }),
            ),
          ),
        }),
      }),
    ),
    success: v.boolean(),
  }),
})

export const getSapiV1ConvertExchangeInfoHandler = defineHandler({
  query: v.partial(
    v.object({
      fromAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      toAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
    }),
  ),
  response: v.array(
    v.object({
      fromAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      toAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
      fromAssetMinAmount: v.pipe(v.string(), v.metadata({ examples: ['0.0004'] })),
      fromAssetMaxAmount: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
      toAssetMinAmount: v.pipe(v.string(), v.metadata({ examples: ['20'] })),
      toAssetMaxAmount: v.pipe(v.string(), v.metadata({ examples: ['2500000'] })),
    }),
  ),
})

export const getSapiV1ConvertAssetInfoHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      fraction: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [8] }),
      ),
    }),
  ),
})

export const postSapiV1ConvertGetQuoteHandler = defineHandler({
  query: v.object({
    fromAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
    toAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
    fromAmount: v.optional(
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
        v.metadata({ examples: [1] }),
      ),
    ),
    toAmount: v.optional(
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
        v.metadata({ examples: [1] }),
      ),
    ),
    validTime: v.optional(v.pipe(v.string(), v.metadata({ examples: ['10s'] }))),
    walletType: v.optional(v.pipe(v.string(), v.metadata({ examples: ['SPOT'] }))),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    quoteId: v.pipe(v.string(), v.metadata({ examples: ['12415572564'] })),
    ratio: v.pipe(v.string(), v.metadata({ examples: ['38163.7'] })),
    inverseRatio: v.pipe(v.string(), v.metadata({ examples: ['0.0000262'] })),
    validTimestamp: v.pipe(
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
      v.metadata({ examples: [1623319461670] }),
    ),
    toAmount: v.pipe(v.string(), v.metadata({ examples: ['3816.37'] })),
    fromAmount: v.pipe(v.string(), v.metadata({ examples: ['0.1'] })),
  }),
})

export const postSapiV1ConvertAcceptQuoteHandler = defineHandler({
  query: v.object({
    quoteId: v.pipe(v.string(), v.metadata({ examples: [1000] })),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    orderId: v.pipe(v.string(), v.metadata({ examples: ['933256278426274426'] })),
    createTime: v.pipe(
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
      v.metadata({ examples: [1623381330472] }),
    ),
    orderStatus: v.pipe(v.string(), v.metadata({ examples: ['PROCESS'] })),
  }),
})

export const getSapiV1ConvertOrderStatusHandler = defineHandler({
  query: v.object({
    orderId: v.optional(v.pipe(v.string(), v.metadata({ examples: [1000] }))),
    quoteId: v.optional(v.pipe(v.string(), v.metadata({ examples: [1000] }))),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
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
      v.metadata({ examples: [933256278426274400] }),
    ),
    orderStatus: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
    fromAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
    fromAmount: v.pipe(v.string(), v.metadata({ examples: ['0.00054414'] })),
    toAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
    toAmount: v.pipe(v.string(), v.metadata({ examples: ['20'] })),
    ratio: v.pipe(v.string(), v.metadata({ examples: ['36755'] })),
    inverseRatio: v.pipe(v.string(), v.metadata({ examples: ['0.00002721'] })),
    createTime: v.pipe(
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
      v.metadata({ examples: [1623381330472] }),
    ),
  }),
})

export const postSapiV1ConvertLimitPlaceOrderHandler = defineHandler({
  query: v.object({
    baseAsset: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
    quoteAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
    limitPrice: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    baseAmount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    quoteAmount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    side: v.pipe(v.picklist(['SELL', 'BUY']), v.metadata({ examples: ['SELL'] })),
    walletType: v.optional(
      v.pipe(v.picklist(['SPOT', 'FUNDING', 'SPOT_FUNDING']), v.metadata({ examples: ['SPOT'] })),
    ),
    expiredType: v.optional(
      v.pipe(v.picklist(['1_D', '3_D', '7_D', '30_D']), v.metadata({ examples: ['1_D'] })),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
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
      v.metadata({ examples: ['1603680255057330400'] }),
    ),
    status: v.pipe(v.string(), v.metadata({ examples: ['PROCESS'] })),
  }),
})

export const postSapiV1ConvertLimitCancelOrderHandler = defineHandler({
  query: v.object({
    orderId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1603680255057330400] }),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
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
      v.metadata({ examples: [1603680255057330400] }),
    ),
    status: v.pipe(v.string(), v.metadata({ examples: ['CANCELED'] })),
  }),
})

export const getSapiV1ConvertLimitQueryOpenOrdersHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    list: v.array(
      v.object({
        quoteId: v.pipe(v.string(), v.metadata({ examples: ['18sdf87kh9df'] })),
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
          v.metadata({ examples: ['1603680255057330400'] }),
        ),
        orderStatus: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
        fromAsset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        fromAmount: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
        toAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
        toAmount: v.pipe(v.string(), v.metadata({ examples: ['2317.89'] })),
        ratio: v.pipe(v.string(), v.metadata({ examples: ['231.789'] })),
        inverseRatio: v.pipe(v.string(), v.metadata({ examples: ['0.00431427'] })),
        createTime: v.pipe(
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
          v.metadata({ examples: [1614089498000] }),
        ),
        expiredTimestamp: v.pipe(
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
          v.metadata({ examples: [1614099498000] }),
        ),
      }),
    ),
  }),
})

export const getSapiV1ConvertTradeFlowHandler = defineHandler({
  query: v.object({
    startTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1624248872184] }),
    ),
    endTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [1624248872185] }),
    ),
    limit: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    list: v.array(
      v.object({
        quoteId: v.pipe(v.string(), v.metadata({ examples: ['f3b91c525b2644c7bc1e1cd31b6e1aa6'] })),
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
          v.metadata({ examples: [940708407462087200] }),
        ),
        orderStatus: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
        fromAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
        fromAmount: v.pipe(v.string(), v.metadata({ examples: ['20'] })),
        toAsset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        toAmount: v.pipe(v.string(), v.metadata({ examples: ['0.06154036'] })),
        ratio: v.pipe(
          v.string(),
          v.description('price ratio'),
          v.metadata({ examples: ['0.00307702'] }),
        ),
        inverseRatio: v.pipe(
          v.string(),
          v.description('inverse price'),
          v.metadata({ examples: ['324.99'] }),
        ),
        createTime: v.pipe(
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
          v.metadata({ examples: [1624248872184] }),
        ),
      }),
    ),
    startTime: v.pipe(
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
      v.metadata({ examples: [1623824139000] }),
    ),
    endTime: v.pipe(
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
      v.metadata({ examples: [1626416139000] }),
    ),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [100] }),
    ),
    moreData: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  }),
})

export const getSapiV1RebateTaxQueryHandler = defineHandler({
  query: v.object({
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    page: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    status: v.pipe(v.string(), v.metadata({ examples: ['OK'] })),
    type: v.pipe(v.string(), v.metadata({ examples: ['GENERAL'] })),
    code: v.pipe(v.string(), v.metadata({ examples: ['000000000'] })),
    data: v.object({
      page: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
      totalRecords: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [2] }),
      ),
      totalPageNum: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [1] }),
      ),
      data: v.array(
        v.object({
          asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
          type: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('rebate type：1 is commission rebate，2 is referral kickback'),
            v.metadata({ examples: [1] }),
          ),
          amount: v.pipe(v.string(), v.metadata({ examples: ['0.0001126'] })),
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
            v.metadata({ examples: [1637651320000] }),
          ),
        }),
      ),
    }),
  }),
})

export const getSapiV1NftHistoryTransactionsHandler = defineHandler({
  query: v.object({
    orderType: v.pipe(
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
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    limit: v.optional(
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
    ),
    page: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
    list: v.array(
      v.object({
        orderNo: v.pipe(
          v.string(),
          v.description(
            '0: purchase order, 1: sell order, 2: royalty income, 3: primary market order, 4: mint fee',
          ),
          v.metadata({ examples: ['1_470502070600699904'] }),
        ),
        tokens: v.array(
          v.object({
            network: v.pipe(v.string(), v.metadata({ examples: ['BSC'] })),
            tokenId: v.pipe(v.string(), v.metadata({ examples: ['216000000496'] })),
            contractAddress: v.pipe(v.string(), v.metadata({ examples: ['MYSTERY_BOX0000087'] })),
          }),
        ),
        tradeTime: v.pipe(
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
          v.metadata({ examples: [1626941236000] }),
        ),
        tradeAmount: v.pipe(v.string(), v.metadata({ examples: ['19.60000000'] })),
        tradeCurrency: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
      }),
    ),
  }),
})

export const getSapiV1NftHistoryDepositHandler = defineHandler({
  query: v.object({
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    limit: v.optional(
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
    ),
    page: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [1] }),
    ),
    list: v.array(
      v.object({
        network: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
        txID: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [null] })),
        contractAdrress: v.pipe(
          v.string(),
          v.metadata({ examples: ['0xe507c961ee127d4439977a61af39c34eafee0dc6'] }),
        ),
        tokenId: v.pipe(v.string(), v.metadata({ examples: ['10014'] })),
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
          v.metadata({ examples: [1629986047000] }),
        ),
      }),
    ),
  }),
})

export const getSapiV1NftHistoryWithdrawHandler = defineHandler({
  query: v.object({
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    limit: v.optional(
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
    ),
    page: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [178] }),
    ),
    list: v.array(
      v.object({
        network: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
        txID: v.pipe(
          v.string(),
          v.metadata({
            examples: ['0x2be5eed31d787fdb4880bc631c8e76bdfb6150e137f5cf1732e0416ea206f57f'],
          }),
        ),
        contractAdrress: v.pipe(
          v.string(),
          v.metadata({ examples: ['0xe507c961ee127d4439977a61af39c34eafee0dc6'] }),
        ),
        tokenId: v.pipe(v.string(), v.metadata({ examples: ['1000001247'] })),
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
          v.metadata({ examples: [1633674433000] }),
        ),
        fee: v.pipe(v.number(), v.metadata({ examples: [0.1] })),
        feeAsset: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
      }),
    ),
  }),
})

export const getSapiV1NftUserGetAssetHandler = defineHandler({
  query: v.object({
    limit: v.optional(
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
    ),
    page: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [347] }),
    ),
    list: v.array(
      v.object({
        network: v.pipe(v.string(), v.metadata({ examples: ['BSC'] })),
        contractAddress: v.pipe(v.string(), v.metadata({ examples: ['REGULAR11234567891779'] })),
        tokenId: v.pipe(v.string(), v.metadata({ examples: ['100900000017'] })),
      }),
    ),
  }),
})

export const postSapiV1GiftcardCreateCodeHandler = defineHandler({
  query: v.object({
    token: v.string(),
    amount: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    code: v.pipe(v.string(), v.metadata({ examples: ['000000'] })),
    message: v.pipe(v.string(), v.metadata({ examples: ['success'] })),
    data: v.object({
      referenceNo: v.pipe(v.string(), v.metadata({ examples: ['0033002327977405'] })),
      code: v.pipe(v.string(), v.metadata({ examples: ['AOGANK3NB4GIT3C6'] })),
      expiredTime: v.pipe(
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
        v.metadata({ examples: [1727417154000] }),
      ),
    }),
    success: v.boolean(),
  }),
})

export const postSapiV1GiftcardRedeemCodeHandler = defineHandler({
  query: v.object({
    code: v.string(),
    externalUid: v.optional(v.string()),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    code: v.pipe(v.string(), v.metadata({ examples: ['000000'] })),
    message: v.pipe(v.string(), v.metadata({ examples: ['success'] })),
    data: v.object({
      token: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
      amount: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
      referenceNo: v.pipe(v.string(), v.metadata({ examples: ['0033002327977405'] })),
      identityNo: v.pipe(v.string(), v.metadata({ examples: ['10316281761814589440'] })),
    }),
    success: v.boolean(),
  }),
})

export const getSapiV1GiftcardVerifyHandler = defineHandler({
  query: v.object({
    referenceNo: v.string(),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    code: v.pipe(v.string(), v.metadata({ examples: ['000000'] })),
    message: v.pipe(v.string(), v.metadata({ examples: ['success'] })),
    data: v.object({
      valid: v.boolean(),
      token: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
      amount: v.pipe(v.string(), v.metadata({ examples: ['0.00000001'] })),
    }),
    success: v.boolean(),
  }),
})

export const getSapiV1GiftcardCryptographyRsaPublicKeyHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    code: v.pipe(v.string(), v.metadata({ examples: ['000000'] })),
    message: v.pipe(v.string(), v.metadata({ examples: ['success'] })),
    data: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCXBBVKLAc1GQ5FsIFFqOHrPTox5noBONIKr+IAedTR9FkVxq6e65updEbfdhRNkMOeYIO2i0UylrjGC0X8YSoIszmrVHeV0l06Zh1oJuZos1+7N+WLuz9JvlPaawof3GUakTxYWWCa9+8KIbLKsoKMdfS96VT+8iOXO3quMGKUmQIDAQAB',
        ],
      }),
    ),
    success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  }),
})

export const postSapiV1GiftcardBuyCodeHandler = defineHandler({
  query: v.object({
    baseToken: v.string(),
    faceToken: v.string(),
    baseTokenAmount: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    code: v.pipe(v.string(), v.metadata({ examples: ['000000'] })),
    message: v.pipe(v.string(), v.metadata({ examples: ['success'] })),
    data: v.object({
      referenceNo: v.pipe(v.string(), v.metadata({ examples: ['0033002327977405'] })),
      code: v.pipe(v.string(), v.metadata({ examples: ['AOGANK3NB4GIT3C6'] })),
      expiredTime: v.pipe(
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
        v.metadata({ examples: [1727417154000] }),
      ),
    }),
    success: v.boolean(),
  }),
})

export const getSapiV1GiftcardBuyCodeTokenLimitHandler = defineHandler({
  query: v.object({
    baseToken: v.string(),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    code: v.pipe(v.string(), v.metadata({ examples: ['000000'] })),
    message: v.pipe(v.string(), v.metadata({ examples: ['success'] })),
    data: v.pipe(
      v.looseObject({
        coin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
        fromMin: v.optional(v.pipe(v.string(), v.metadata({ examples: ['0.01'] }))),
        fromMax: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1'] }))),
      }),
      v.check((input) => ['referenceNo', 'code'].every((key) => key in input)),
    ),
    success: v.boolean(),
  }),
})

export const getSapiV1LendingAutoInvestTargetAssetListHandler = defineHandler({
  query: v.object({
    targetAsset: v.optional(v.string()),
    size: v.optional(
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
    ),
    current: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.partial(
    v.object({
      targetAssets: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      autoInvestAssetList: v.array(
        v.object({
          targetAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
          roiAndDimensionTypeList: v.array(
            v.object({
              simulateRoi: v.pipe(v.string(), v.metadata({ examples: ['5.004'] })),
              dimensionValue: v.pipe(v.string(), v.metadata({ examples: ['3'] })),
              dimensionUnit: v.pipe(v.string(), v.metadata({ examples: ['year'] })),
            }),
          ),
        }),
      ),
    }),
  ),
})

export const getSapiV1LendingAutoInvestTargetAssetRoiListHandler = defineHandler({
  query: v.object({
    targetAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
    hisRoiType: v.pipe(v.string(), v.metadata({ examples: ['FIVE_YEAR'] })),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      date: v.pipe(v.string(), v.metadata({ examples: ['1648378800000'] })),
      simulateRoi: v.pipe(v.string(), v.metadata({ examples: ['1.75'] })),
    }),
  ),
})

export const getSapiV1LendingAutoInvestAllAssetHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    targetAssets: v.array(v.pipe(v.string(), v.metadata({ examples: [['BTC', 'BNB']] }))),
    sourceAssets: v.array(v.pipe(v.string(), v.metadata({ examples: [['BTC', 'BNB']] }))),
  }),
})

export const getSapiV1LendingAutoInvestSourceAssetListHandler = defineHandler({
  query: v.object({
    targetAsset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
    indexId: v.optional(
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
    ),
    usageType: v.pipe(v.string(), v.metadata({ examples: ['RECURRING'] })),
    flexibleAllowedToUse: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    feeRate: v.pipe(v.string(), v.metadata({ examples: ['0.002'] })),
    sourceAssets: v.array(
      v.object({
        sourceAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
        assetMinAmount: v.pipe(v.string(), v.metadata({ examples: ['0.1'] })),
        assetMaxAmount: v.pipe(v.string(), v.metadata({ examples: ['1000000'] })),
        scale: v.pipe(v.string(), v.metadata({ examples: ['2'] })),
        flexibleAmount: v.pipe(v.string(), v.metadata({ examples: ['1111'] })),
      }),
    ),
  }),
})

export const postSapiV1LendingAutoInvestPlanAddHandler = defineHandler({
  query: v.object({
    sourceType: v.pipe(v.picklist(['MAIN_SITE', 'TR']), v.metadata({ examples: ['MAIN_SITE'] })),
    requestId: v.optional(v.string()),
    planType: v.pipe(
      v.picklist(['SINGLE', 'PORTFOLIO', 'INDEX']),
      v.metadata({ examples: ['SINGLE'] }),
    ),
    IndexId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    subscriptionAmount: v.pipe(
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
    subscriptionCycle: v.picklist([
      'H1',
      'H4',
      'H8',
      'H12',
      'WEEKLY',
      'DAILY',
      'MONTHLY',
      'BI_WEEKLY',
    ]),
    subscriptionStartDay: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    subscriptionStartWeekday: v.optional(
      v.picklist(['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']),
    ),
    subscriptionStartTime: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    sourceAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
    flexibleAllowedToUse: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    details: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.partial(
          v.object({
            targetAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
            percentage: v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          }),
        ),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    planId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12345] })),
    nextExecutionDateTime: v.pipe(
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
      v.metadata({ examples: [1648378800000] }),
    ),
  }),
})

export const postSapiV1LendingAutoInvestPlanEditHandler = defineHandler({
  query: v.object({
    planId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    subscriptionAmount: v.pipe(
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
    subscriptionCycle: v.picklist([
      'H1',
      'H4',
      'H8',
      'H12',
      'WEEKLY',
      'DAILY',
      'MONTHLY',
      'BI_WEEKLY',
    ]),
    subscriptionStartDay: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    subscriptionStartWeekday: v.optional(
      v.picklist(['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']),
    ),
    subscriptionStartTime: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    sourceAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
    flexibleAllowedToUse: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    details: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.partial(
            v.object({
              targetAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
              percentage: v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            }),
          ),
        ),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    planId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12345] })),
    nextExecutionDateTime: v.pipe(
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
      v.metadata({ examples: [1648378800000] }),
    ),
  }),
})

export const postSapiV1LendingAutoInvestPlanEditStatusHandler = defineHandler({
  query: v.object({
    planId: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    status: v.picklist(['ONGOING', 'PAUSED', 'REMOVED']),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    planId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12345] })),
    nextExecutionDateTime: v.pipe(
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
      v.metadata({ examples: [1648378800000] }),
    ),
    status: v.pipe(v.string(), v.metadata({ examples: ['ONGOING'] })),
  }),
})

export const getSapiV1LendingAutoInvestPlanListHandler = defineHandler({
  query: v.object({
    planType: v.string(),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    planValueInUSD: v.pipe(v.string(), v.metadata({ examples: ['123'] })),
    planValueInBTC: v.pipe(v.string(), v.metadata({ examples: ['0.1'] })),
    pnlInUSD: v.pipe(v.string(), v.metadata({ examples: ['120'] })),
    roi: v.pipe(v.string(), v.metadata({ examples: ['2.3'] })),
    plan: v.array(
      v.object({
        planId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12345] })),
        planType: v.pipe(v.string(), v.metadata({ examples: ['SINGLE'] })),
        editAllowed: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
        creationDateTime: v.pipe(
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
          v.metadata({ examples: [1648378800000] }),
        ),
        firstExecutionDateTime: v.pipe(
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
          v.metadata({ examples: [1648378800000] }),
        ),
        nextExecutionDateTime: v.pipe(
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
          v.metadata({ examples: [1648378800000] }),
        ),
        status: v.pipe(v.string(), v.metadata({ examples: ['ONGOING'] })),
        lastUpdatedDateTime: v.pipe(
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
          v.metadata({ examples: [1648378800000] }),
        ),
        targetAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        totalTargetAmount: v.pipe(v.string(), v.metadata({ examples: ['0.111'] })),
        sourceAsset: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
        totalInvestedInUSD: v.pipe(v.string(), v.metadata({ examples: ['4.555'] })),
        subscriptionAmount: v.pipe(v.string(), v.metadata({ examples: ['0.1'] })),
        subscriptionCycle: v.pipe(v.string(), v.metadata({ examples: ['WEEKLY'] })),
        subscriptionStartDay: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        subscriptionStartWeekday: v.pipe(v.string(), v.metadata({ examples: ['MON'] })),
        subscriptionStartTime: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        sourceWallet: v.pipe(v.string(), v.metadata({ examples: ['SPOT_WALLET'] })),
        flexibleAllowedToUse: v.pipe(v.string(), v.metadata({ examples: ['false'] })),
        planValueInUSD: v.pipe(v.string(), v.metadata({ examples: ['101.2'] })),
        pnlInUSD: v.pipe(v.string(), v.metadata({ examples: ['101.2'] })),
        roi: v.pipe(v.string(), v.metadata({ examples: ['1.02'] })),
      }),
    ),
  }),
})

export const getSapiV1LendingAutoInvestPlanIdHandler = defineHandler({
  query: v.object({
    planId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    requestId: v.optional(v.string()),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.partial(
    v.object({
      planValueInUSD: v.pipe(v.string(), v.metadata({ examples: ['123'] })),
      planValueInBTC: v.pipe(v.string(), v.metadata({ examples: ['0.1'] })),
      pnlInUSD: v.pipe(v.string(), v.metadata({ examples: ['120'] })),
      roi: v.pipe(v.string(), v.metadata({ examples: ['2.3'] })),
      plan: v.array(
        v.object({
          planId: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [12345] })),
          planType: v.pipe(v.string(), v.metadata({ examples: ['SINGLE'] })),
          editAllowed: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
          flexibleAllowedToUse: v.pipe(v.string(), v.metadata({ examples: ['false'] })),
          creationDateTime: v.pipe(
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
            v.metadata({ examples: [1648378800000] }),
          ),
          firstExecutionDateTime: v.pipe(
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
            v.metadata({ examples: [1648378800000] }),
          ),
          nextExecutionDateTime: v.pipe(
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
            v.metadata({ examples: [1648378800000] }),
          ),
          status: v.pipe(v.string(), v.metadata({ examples: ['ONGOING'] })),
          targetAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
          sourceAsset: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
          totalInvestedInUSD: v.pipe(v.string(), v.metadata({ examples: ['4.555'] })),
          planValueInUSD: v.pipe(v.string(), v.metadata({ examples: ['101.2'] })),
          pnlInUSD: v.pipe(v.string(), v.metadata({ examples: ['101.2'] })),
          roi: v.pipe(v.string(), v.metadata({ examples: ['1.02'] })),
          details: v.array(
            v.object({
              targetAsset: v.pipe(v.string(), v.metadata({ examples: ['ADA'] })),
              averagePriceInUSD: v.pipe(v.string(), v.metadata({ examples: ['3.4'] })),
              totalInvestedInUSD: v.pipe(v.string(), v.metadata({ examples: ['222.21'] })),
              purchasedAmount: v.pipe(v.string(), v.metadata({ examples: ['122.12345678'] })),
              purchasedAmountUnit: v.pipe(v.string(), v.metadata({ examples: ['ADA'] })),
              pnlInUSD: v.pipe(v.string(), v.metadata({ examples: ['109.2'] })),
              roi: v.pipe(v.string(), v.metadata({ examples: ['0.1'] })),
              percentage: v.pipe(v.string(), v.metadata({ examples: ['50'] })),
              assetStatus: v.pipe(v.string(), v.metadata({ examples: ['ACTIVE'] })),
              availableAmount: v.pipe(v.string(), v.metadata({ examples: ['122.12345678'] })),
              availableAmountUnit: v.pipe(v.string(), v.metadata({ examples: ['ADA'] })),
              redeemedAmout: v.pipe(v.string(), v.metadata({ examples: ['122.12345678'] })),
              redeemedAmoutUnit: v.pipe(v.string(), v.metadata({ examples: ['ADA'] })),
              assetValueInUSD: v.pipe(v.string(), v.metadata({ examples: ['101.2'] })),
            }),
          ),
        }),
      ),
    }),
  ),
})

export const getSapiV1LendingAutoInvestHistoryListHandler = defineHandler({
  query: v.object({
    planId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    targetAsset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    planType: v.optional(v.picklist(['SINGLE', 'PORTFOLIO', 'INDEX', 'ALL'])),
    size: v.optional(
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
    ),
    current: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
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
        v.metadata({ examples: [12345] }),
      ),
      targetAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      planType: v.pipe(v.string(), v.metadata({ examples: ['SINGLE'] })),
      planName: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      planId: v.pipe(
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
        v.metadata({ examples: [1234] }),
      ),
      transactionDateTime: v.pipe(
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
        v.metadata({ examples: [1648378800000] }),
      ),
      transactionStatus: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
      failedType: v.pipe(v.string(), v.metadata({ examples: ['INSUFFICIENT_BALANCE'] })),
      sourceAsset: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
      sourceAssetAmount: v.pipe(v.string(), v.metadata({ examples: ['297.12345'] })),
      targetAssetAmount: v.pipe(v.string(), v.metadata({ examples: ['297.12345'] })),
      sourceWallet: v.pipe(v.string(), v.metadata({ examples: ['SPOT_WALLET'] })),
      flexibleUsed: v.pipe(v.string(), v.metadata({ examples: ['false'] })),
      transactionFee: v.pipe(v.string(), v.metadata({ examples: ['0.002'] })),
      transactionFeeUnit: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
      executionPrice: v.pipe(v.string(), v.metadata({ examples: ['2342'] })),
      executionType: v.pipe(v.string(), v.metadata({ examples: ['RECURRING'] })),
      subscriptionCycle: v.pipe(v.string(), v.metadata({ examples: ['WEEKLY'] })),
    }),
  ),
})

export const getSapiV1LendingAutoInvestIndexInfoHandler = defineHandler({
  query: v.object({
    indexId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    indexId: v.pipe(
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
    indexName: v.pipe(v.string(), v.metadata({ examples: ['BINANCE TOP 10 EW'] })),
    status: v.pipe(v.string(), v.metadata({ examples: ['RUNNING'] })),
    assetAllocation: v.array(
      v.object({
        targetAsset: v.pipe(v.string(), v.metadata({ examples: ['ADA'] })),
        allocation: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
      }),
    ),
  }),
})

export const getSapiV1LendingAutoInvestIndexUserSummaryHandler = defineHandler({
  query: v.object({
    indexId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    indexId: v.pipe(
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
    totalInvestedInUSD: v.pipe(v.string(), v.metadata({ examples: ['114.555'] })),
    currentInvestedInUSD: v.pipe(
      v.string(),
      v.description('current invest'),
      v.metadata({ examples: ['101.2'] }),
    ),
    pnlInUSD: v.pipe(
      v.string(),
      v.description('PNL of the plan in USD based on current amount'),
      v.metadata({ examples: ['101.2'] }),
    ),
    roi: v.pipe(
      v.string(),
      v.description('ROI of the plan based on current amount'),
      v.metadata({ examples: ['1.023'] }),
    ),
    assetAllocation: v.array(
      v.object({
        targetAsset: v.pipe(
          v.string(),
          v.description('for pie chart'),
          v.metadata({ examples: ['ADA'] }),
        ),
        allocation: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
      }),
    ),
    details: v.array(
      v.object({
        targetAsset: v.pipe(v.string(), v.metadata({ examples: ['ADA'] })),
        averagePriceInUSD: v.pipe(
          v.string(),
          v.description('average price of the asset in USD'),
          v.metadata({ examples: ['3.4'] }),
        ),
        totalInvestedInUSD: v.pipe(
          v.string(),
          v.description('total source asset invested for this target asset in equivilent of USD'),
          v.metadata({ examples: ['222.21'] }),
        ),
        currentInvestedInUSD: v.pipe(
          v.string(),
          v.description('current invest'),
          v.metadata({ examples: ['101.2'] }),
        ),
        purchasedAmount: v.pipe(
          v.string(),
          v.description('purchased amount of target asset'),
          v.metadata({ examples: ['122.2'] }),
        ),
        pnlInUSD: v.pipe(
          v.string(),
          v.description('PNL denominated in USD'),
          v.metadata({ examples: ['109.2'] }),
        ),
        roi: v.pipe(
          v.string(),
          v.description('ROI calculated in decimal'),
          v.metadata({ examples: ['0.2'] }),
        ),
        percentage: v.pipe(
          v.string(),
          v.description("asset allocation in the plan. If it's single plan, then it's 100"),
          v.metadata({ examples: ['10'] }),
        ),
        availableAmount: v.pipe(v.string(), v.metadata({ examples: ['122.12345678'] })),
        redeemedAmount: v.pipe(v.string(), v.metadata({ examples: ['122'] })),
        assetValueInUSD: v.pipe(v.string(), v.metadata({ examples: ['101'] })),
      }),
    ),
  }),
})

export const postSapiV1LendingAutoInvestOneOffHandler = defineHandler({
  query: v.object({
    sourceType: v.pipe(v.string(), v.metadata({ examples: ['MAIN_SITE'] })),
    requestId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['TR12354859'] }))),
    subscriptionAmount: v.pipe(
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
      v.metadata({ examples: [10.1] }),
    ),
    sourceAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
    flexibleAllowedToUse: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    planId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [12345] }),
      ),
    ),
    indexId: v.optional(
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
    ),
    details: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.partial(
            v.object({
              targetAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
              percentage: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.metadata({ examples: [40] }),
              ),
            }),
          ),
        ),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    transactionId: v.pipe(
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
      v.metadata({ examples: [12345] }),
    ),
    waitSecond: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [5] }),
    ),
  }),
})

export const getSapiV1LendingAutoInvestOneOffStatusHandler = defineHandler({
  query: v.object({
    transactionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [12345] }),
    ),
    requestId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['TR12354859'] }))),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    transactionId: v.pipe(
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
      v.metadata({ examples: [12345] }),
    ),
    status: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
  }),
})

export const postSapiV1LendingAutoInvestRedeemHandler = defineHandler({
  query: v.object({
    indexId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [123456] }),
    ),
    requestId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['TR12354859'] }))),
    redemptionPercentage: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      v.metadata({ examples: [10] }),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    redemptionId: v.pipe(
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
      v.metadata({ examples: [12345] }),
    ),
  }),
})

export const getSapiV1LendingAutoInvestRedeemHistoryHandler = defineHandler({
  query: v.object({
    requestId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [12345] }),
    ),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    current: v.optional(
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
    ),
    asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
    size: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      indexId: v.pipe(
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
      indexName: v.pipe(v.string(), v.metadata({ examples: ['BINANCE TOP 10 EW'] })),
      redemptionId: v.pipe(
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
      status: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
      asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      amount: v.pipe(v.string(), v.metadata({ examples: ['0.005'] })),
      redemptionDateTime: v.pipe(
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
        v.metadata({ examples: [1648378800000] }),
      ),
      transactionFee: v.pipe(v.string(), v.metadata({ examples: ['0'] })),
      transactionFeeUnit: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
    }),
  ),
})

export const getSapiV1LendingAutoInvestRebalanceHistoryHandler = defineHandler({
  query: v.object({
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    current: v.optional(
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
    ),
    size: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      indexId: v.pipe(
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
      indexName: v.pipe(v.string(), v.metadata({ examples: ['BINANCE TOP 10 EW'] })),
      rebalanceId: v.pipe(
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
      status: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
      rebalanceFee: v.pipe(v.string(), v.metadata({ examples: ['10'] })),
      rebalanceFeeUnit: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
      transactionDetails: v.array(
        v.object({
          asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
          transactionDateTime: v.pipe(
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
            v.metadata({ examples: [1648378800000] }),
          ),
          rebalanceDirection: v.pipe(v.string(), v.metadata({ examples: ['BUY'] })),
          rebalanceAmount: v.pipe(v.string(), v.metadata({ examples: ['0.005'] })),
        }),
      ),
    }),
  ),
})

export const postSapiV2EthStakingEthStakeHandler = defineHandler({
  query: v.object({
    amount: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    wbethAmount: v.pipe(v.string(), v.metadata({ examples: ['0.23092091'] })),
    conversionRatio: v.pipe(
      v.string(),
      v.description('ETH amount per 1 WBETH'),
      v.metadata({ examples: ['1.001212342342'] }),
    ),
  }),
})

export const postSapiV1EthStakingEthRedeemHandler = defineHandler({
  query: v.object({
    asset: v.optional(v.string()),
    amount: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    arrivalTime: v.pipe(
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
      v.metadata({ examples: [1575018510000] }),
    ),
    ethAmount: v.pipe(v.string(), v.metadata({ examples: ['0.23092091'] })),
    conversionRatio: v.pipe(v.string(), v.metadata({ examples: ['1.00121234'] })),
  }),
})

export const getSapiV1EthStakingEthHistoryStakingHistoryHandler = defineHandler({
  query: v.object({
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    current: v.optional(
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
    ),
    size: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    rows: v.array(
      v.object({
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
          v.metadata({ examples: [1575018510000] }),
        ),
        asset: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
        amount: v.pipe(v.string(), v.metadata({ examples: ['21312.23223'] })),
        status: v.pipe(
          v.string(),
          v.description('PENDING, SUCCESS, FAILED'),
          v.metadata({ examples: ['SUCCESS'] }),
        ),
        distributeAmount: v.pipe(v.string(), v.metadata({ examples: ['21286.42584'] })),
        conversionRatio: v.pipe(v.string(), v.metadata({ examples: ['1.00121234'] })),
      }),
    ),
    total: v.pipe(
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
  }),
})

export const getSapiV1EthStakingEthHistoryRedemptionHistoryHandler = defineHandler({
  query: v.object({
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    current: v.optional(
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
    ),
    size: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    rows: v.array(
      v.object({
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
          v.metadata({ examples: [1575018510000] }),
        ),
        arrivalTime: v.pipe(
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
          v.metadata({ examples: [1575018510000] }),
        ),
        asset: v.pipe(v.string(), v.metadata({ examples: ['BETH'] })),
        amount: v.pipe(v.string(), v.metadata({ examples: ['21312.23223'] })),
        status: v.pipe(
          v.string(),
          v.description('PENDING, SUCCESS, FAILED'),
          v.metadata({ examples: ['SUCCESS'] }),
        ),
        distributeAsset: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
        distributeAmount: v.pipe(v.string(), v.metadata({ examples: ['21338.0699'] })),
        conversionRatio: v.pipe(v.string(), v.metadata({ examples: ['1.00121234'] })),
      }),
    ),
    total: v.pipe(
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
  }),
})

export const getSapiV1EthStakingEthHistoryRewardsHistoryHandler = defineHandler({
  query: v.object({
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    current: v.optional(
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
    ),
    size: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    rows: v.array(
      v.object({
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
          v.metadata({ examples: [1575018510000] }),
        ),
        asset: v.pipe(v.string(), v.metadata({ examples: ['ETH'] })),
        holding: v.pipe(
          v.string(),
          v.description('BETH holding balance'),
          v.metadata({ examples: ['2.3223'] }),
        ),
        amount: v.pipe(
          v.string(),
          v.description('Distributed rewards'),
          v.metadata({ examples: ['0.23223'] }),
        ),
        annualPercentageRate: v.pipe(
          v.string(),
          v.description('0.5 means 50% here'),
          v.metadata({ examples: ['0.5'] }),
        ),
        status: v.pipe(v.string(), v.metadata({ examples: ['SUCCESS'] })),
      }),
    ),
    total: v.pipe(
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
  }),
})

export const getSapiV1EthStakingEthQuotaHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    leftStakingPersonalQuota: v.pipe(
      v.string(),
      v.description('Show min(Daily available limit, total personal staking quota)'),
      v.metadata({ examples: ['1000'] }),
    ),
    leftRedemptionPersonalQuota: v.pipe(
      v.string(),
      v.description('Show min(Daily personal redeem quota, total redemption limit)'),
      v.metadata({ examples: ['1000'] }),
    ),
  }),
})

export const getSapiV1EthStakingEthHistoryRateHistoryHandler = defineHandler({
  query: v.object({
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    current: v.optional(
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
    ),
    size: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    rows: v.array(
      v.object({
        annualPercentageRate: v.pipe(
          v.string(),
          v.description('BETH APR'),
          v.metadata({ examples: ['0.5'] }),
        ),
        exchangeRate: v.pipe(
          v.string(),
          v.description('BETH value per 1 WBETH'),
          v.metadata({ examples: ['1.00121234'] }),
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
          v.metadata({ examples: [1575018510000] }),
        ),
      }),
    ),
    total: v.pipe(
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
  }),
})

export const getSapiV2EthStakingAccountHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    holdingInETH: v.pipe(v.string(), v.metadata({ examples: ['1.22330928'] })),
    holdings: v.object({
      wbethAmount: v.pipe(v.string(), v.metadata({ examples: ['1.10928781'] })),
      bethAmount: v.pipe(v.string(), v.metadata({ examples: ['1.90002112'] })),
    }),
    thirtyDaysProfitInETH: v.pipe(v.string(), v.metadata({ examples: ['0.22330928'] })),
    profit: v.object({
      amountFromWBETH: v.pipe(v.string(), v.metadata({ examples: ['0.12330928'] })),
      amountFromBETH: v.pipe(v.string(), v.metadata({ examples: ['0.1'] })),
    }),
  }),
})

export const postSapiV1EthStakingWbethWrapHandler = defineHandler({
  query: v.object({
    amount: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    wbethAmount: v.pipe(v.string(), v.metadata({ examples: ['0.22330928'] })),
    exchangeRate: v.pipe(v.string(), v.metadata({ examples: ['1.001212343432'] })),
  }),
})

export const getSapiV1EthStakingWbethHistoryWrapHistoryHandler = defineHandler({
  query: v.object({
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    current: v.optional(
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
    ),
    size: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    rows: v.array(
      v.object({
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
          v.metadata({ examples: [1575018510000] }),
        ),
        fromAsset: v.pipe(v.string(), v.metadata({ examples: ['BETH'] })),
        fromAmount: v.pipe(v.string(), v.metadata({ examples: ['21312.23223'] })),
        toAsset: v.pipe(v.string(), v.metadata({ examples: ['WBETH'] })),
        toAmount: v.pipe(v.string(), v.metadata({ examples: ['21312.23223'] })),
        exchangeRate: v.pipe(
          v.string(),
          v.description('BETH amount per 1 WBETH'),
          v.metadata({ examples: ['1.01243253'] }),
        ),
        status: v.pipe(
          v.string(),
          v.description('PENDING, SUCCESS, FAILED'),
          v.metadata({ examples: ['SUCCESS'] }),
        ),
      }),
    ),
    total: v.pipe(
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
  }),
})

export const getSapiV1EthStakingWbethHistoryUnwrapHistoryHandler = defineHandler({
  query: v.object({
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    current: v.optional(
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
    ),
    size: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    rows: v.array(
      v.object({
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
          v.metadata({ examples: [1575018510000] }),
        ),
        fromAsset: v.pipe(v.string(), v.metadata({ examples: ['WBETH'] })),
        fromAmount: v.pipe(v.string(), v.metadata({ examples: ['21312.23223'] })),
        toAsset: v.pipe(v.string(), v.metadata({ examples: ['BETH'] })),
        toAmount: v.pipe(v.string(), v.metadata({ examples: ['21312.23223'] })),
        exchangeRate: v.pipe(
          v.string(),
          v.description('BETH amount per 1 WBETH'),
          v.metadata({ examples: ['1.01243253'] }),
        ),
        status: v.pipe(
          v.string(),
          v.description('PENDING, SUCCESS, FAILED'),
          v.metadata({ examples: ['SUCCESS'] }),
        ),
      }),
    ),
    total: v.pipe(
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
  }),
})

export const getSapiV1EthStakingEthHistoryWbethRewardsHistoryHandler = defineHandler({
  query: v.object({
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    current: v.optional(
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
    ),
    size: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    estRewardsInETH: v.pipe(v.string(), v.metadata({ examples: ['1.23230920'] })),
    rows: v.array(
      v.object({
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
          v.metadata({ examples: [1575018510000] }),
        ),
        amountInETH: v.pipe(
          v.string(),
          v.description('Estimated rewards accrued within WBETH'),
          v.metadata({ examples: ['0.23223'] }),
        ),
        holding: v.pipe(
          v.string(),
          v.description('WBETH holding balance'),
          v.metadata({ examples: ['2.3223'] }),
        ),
        holdingInETH: v.pipe(v.string(), v.metadata({ examples: ['2.4231'] })),
        annualPercentageRate: v.pipe(v.string(), v.metadata({ examples: ['0.5'] })),
      }),
    ),
    total: v.pipe(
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
  }),
})

export const getSapiV1CopyTradingFuturesUserStatusHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    code: v.pipe(v.string(), v.metadata({ examples: ['000000'] })),
    message: v.pipe(v.string(), v.metadata({ examples: ['success'] })),
    data: v.object({
      isLeadTrader: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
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
        v.metadata({ examples: [1717382310843] }),
      ),
    }),
    success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  }),
})

export const getSapiV1CopyTradingFuturesLeadSymbolHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    code: v.pipe(v.string(), v.metadata({ examples: ['000000'] })),
    message: v.pipe(v.string(), v.metadata({ examples: ['success'] })),
    data: v.object({
      symbol: v.pipe(v.string(), v.metadata({ examples: ['BTCUSDT'] })),
      baseAsset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
      quoteAsset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
    }),
  }),
})

export const getSapiV1SimpleEarnFlexibleListHandler = defineHandler({
  query: v.object({
    asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BTC'] }))),
    current: v.optional(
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
    ),
    size: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    rows: v.array(
      v.object({
        asset: v.pipe(v.string(), v.metadata({ examples: ['BTC'] })),
        latestAnnualPercentageRate: v.pipe(v.string(), v.metadata({ examples: ['0.05000000'] })),
        tierAnnualPercentageRate: v.object({
          '0-5BTC': v.pipe(v.number(), v.metadata({ examples: [0.05] })),
          '5-10BTC': v.pipe(v.number(), v.metadata({ examples: [0.03] })),
        }),
        airDropPercentageRate: v.pipe(v.string(), v.metadata({ examples: ['0.05000000'] })),
        canPurchase: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        canRedeem: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        isSoldOut: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        hot: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        minPurchaseAmount: v.pipe(v.string(), v.metadata({ examples: ['0.01000000'] })),
        productId: v.pipe(v.string(), v.metadata({ examples: ['BTC001'] })),
        subscriptionStartTime: v.pipe(v.string(), v.metadata({ examples: ['1646182276000'] })),
        status: v.pipe(v.string(), v.metadata({ examples: ['PURCHASING'] })),
      }),
    ),
    total: v.pipe(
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
  }),
})

export const getSapiV1SimpleEarnLockedListHandler = defineHandler({
  query: v.object({
    asset: v.optional(v.pipe(v.string(), v.metadata({ examples: ['BNB'] }))),
    current: v.optional(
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
    ),
    size: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    rows: v.array(
      v.object({
        projectId: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        detail: v.object({
          asset: v.pipe(v.string(), v.metadata({ examples: ['AXS'] })),
          rewardAsset: v.pipe(v.string(), v.metadata({ examples: ['AXS'] })),
          duration: v.pipe(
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
            v.metadata({ examples: [90] }),
          ),
          renewable: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          isSoldOut: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
          apr: v.pipe(v.string(), v.metadata({ examples: ['1.2069'] })),
          status: v.pipe(v.string(), v.metadata({ examples: ['CREATED'] })),
          subscriptionStartTime: v.pipe(v.string(), v.metadata({ examples: ['1646182276000'] })),
          extraRewardAsset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
          extraRewardAPR: v.pipe(v.string(), v.metadata({ examples: ['0.23'] })),
        }),
        quota: v.object({
          totalPersonalQuota: v.pipe(v.string(), v.metadata({ examples: ['2'] })),
          minimum: v.pipe(v.string(), v.metadata({ examples: ['0.001'] })),
        }),
      }),
    ),
    total: v.pipe(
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
  }),
})

export const postSapiV1SimpleEarnFlexibleSubscribeHandler = defineHandler({
  query: v.object({
    productId: v.string(),
    amount: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    autoSubscribe: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    sourceAccount: v.optional(v.string()),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    purchaseId: v.pipe(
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
      v.metadata({ examples: [40607] }),
    ),
    success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  }),
})

export const postSapiV1SimpleEarnLockedSubscribeHandler = defineHandler({
  query: v.object({
    projectId: v.string(),
    amount: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    autoSubscribe: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    sourceAccount: v.optional(v.string()),
    redeemTo: v.optional(v.picklist(['SPOT', 'FLEXIBLE'])),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    purchaseId: v.pipe(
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
      v.metadata({ examples: [40607] }),
    ),
    positionId: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
    success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  }),
})

export const postSapiV1SimpleEarnFlexibleRedeemHandler = defineHandler({
  query: v.object({
    productId: v.string(),
    redeemAll: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    amount: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    destAccount: v.optional(v.string()),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    redeemId: v.pipe(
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
      v.metadata({ examples: [40607] }),
    ),
    success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  }),
})

export const postSapiV1SimpleEarnLockedRedeemHandler = defineHandler({
  query: v.object({
    positionId: v.string(),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    redeemId: v.pipe(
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
      v.metadata({ examples: [40607] }),
    ),
    success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  }),
})

export const getSapiV1SimpleEarnFlexiblePositionHandler = defineHandler({
  query: v.object({
    asset: v.optional(v.string()),
    productId: v.optional(v.string()),
    current: v.optional(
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
    ),
    size: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    rows: v.array(
      v.object({
        totalAmount: v.pipe(v.string(), v.metadata({ examples: ['75.46000000'] })),
        tierAnnualPercentageRate: v.object({
          '0-5BTC': v.pipe(v.number(), v.metadata({ examples: [0.05] })),
          '5-10BTC': v.pipe(v.number(), v.metadata({ examples: [0.03] })),
        }),
        latestAnnualPercentageRate: v.pipe(v.string(), v.metadata({ examples: ['0.02599895'] })),
        yesterdayAirdropPercentageRate: v.pipe(
          v.string(),
          v.metadata({ examples: ['0.02599895'] }),
        ),
        asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
        airDropAsset: v.pipe(v.string(), v.metadata({ examples: ['BETH'] })),
        canRedeem: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        collateralAmount: v.pipe(v.string(), v.metadata({ examples: ['232.23123213'] })),
        productId: v.pipe(v.string(), v.metadata({ examples: ['USDT001'] })),
        yesterdayRealTimeRewards: v.pipe(v.string(), v.metadata({ examples: ['0.10293829'] })),
        cumulativeBonusRewards: v.pipe(v.string(), v.metadata({ examples: ['0.22759183'] })),
        cumulativeRealTimeRewards: v.pipe(v.string(), v.metadata({ examples: ['0.22759183'] })),
        cumulativeTotalRewards: v.pipe(v.string(), v.metadata({ examples: ['0.45459183'] })),
        autoSubscribe: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      }),
    ),
    total: v.pipe(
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
  }),
})

export const getSapiV1SimpleEarnLockedPositionHandler = defineHandler({
  query: v.object({
    asset: v.optional(v.string()),
    positionId: v.optional(v.string()),
    projectId: v.optional(v.string()),
    current: v.optional(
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
    ),
    size: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    rows: v.array(
      v.object({
        positionId: v.pipe(v.string(), v.metadata({ examples: ['123123'] })),
        parentPositionId: v.pipe(v.string(), v.metadata({ examples: ['123122'] })),
        projectId: v.pipe(v.string(), v.metadata({ examples: ['Axs*90'] })),
        asset: v.pipe(v.string(), v.metadata({ examples: ['AXS'] })),
        amount: v.pipe(v.string(), v.metadata({ examples: ['122.09202928'] })),
        purchaseTime: v.pipe(v.string(), v.metadata({ examples: ['1646182276000'] })),
        duration: v.pipe(v.string(), v.metadata({ examples: ['60'] })),
        accrualDays: v.pipe(v.string(), v.metadata({ examples: ['4'] })),
        rewardAsset: v.pipe(v.string(), v.metadata({ examples: ['AXS'] })),
        APY: v.pipe(v.string(), v.metadata({ examples: ['0.23'] })),
        rewardAmt: v.pipe(
          v.string(),
          v.description('Earned amount'),
          v.metadata({ examples: ['5.17181528'] }),
        ),
        extraRewardAsset: v.pipe(
          v.string(),
          v.description('Rewards assets of extra staking type'),
          v.metadata({ examples: ['BNB'] }),
        ),
        extraRewardAPR: v.pipe(
          v.string(),
          v.description('APR of extra staking type'),
          v.metadata({ examples: ['0.0203'] }),
        ),
        estExtraRewardAmt: v.pipe(
          v.string(),
          v.description('Rewards of extra staking type, distribute when order expires'),
          v.metadata({ examples: ['5.17181528'] }),
        ),
        nextPay: v.pipe(
          v.string(),
          v.description('Next estimated rewards payment'),
          v.metadata({ examples: ['1.29295383'] }),
        ),
        nextPayDate: v.pipe(
          v.string(),
          v.description('Next rewards payment date'),
          v.metadata({ examples: ['1646697600000'] }),
        ),
        payPeriod: v.pipe(
          v.string(),
          v.description('Payment cycle'),
          v.metadata({ examples: ['1'] }),
        ),
        redeemAmountEarly: v.pipe(
          v.string(),
          v.description('Early redemption amount'),
          v.metadata({ examples: ['2802.24068892'] }),
        ),
        rewardsEndDate: v.pipe(
          v.string(),
          v.description('Rewards accrual end date'),
          v.metadata({ examples: ['1651449600000'] }),
        ),
        deliverDate: v.pipe(
          v.string(),
          v.description('Redemption arrival time'),
          v.metadata({ examples: ['1651536000000'] }),
        ),
        redeemPeriod: v.pipe(
          v.string(),
          v.description('Redemption interval'),
          v.metadata({ examples: ['1'] }),
        ),
        redeemingAmt: v.pipe(
          v.string(),
          v.description('Amount under redemption'),
          v.metadata({ examples: ['232.2323'] }),
        ),
        redeemTo: v.pipe(
          v.string(),
          v.description('Redeem to Flexible product or Spot wallet'),
          v.metadata({ examples: ['FLEXIBLE'] }),
        ),
        partialAmtDeliverDate: v.pipe(
          v.string(),
          v.description('Arrival time of partial redemption amount of order'),
          v.metadata({ examples: ['1651536000000'] }),
        ),
        canRedeemEarly: v.pipe(
          v.boolean(),
          v.description('When it is true, early redemption can be operated'),
          v.metadata({ examples: [true] }),
        ),
        canFastRedemption: v.pipe(
          v.boolean(),
          v.description('When it is true, fast redemption can be operated'),
          v.metadata({ examples: [true] }),
        ),
        autoSubscribe: v.pipe(
          v.boolean(),
          v.description('When it is true, auto staking can be operated'),
          v.metadata({ examples: [true] }),
        ),
        type: v.pipe(
          v.string(),
          v.description('Order type is auto subscribe or normal'),
          v.metadata({ examples: ['AUTO'] }),
        ),
        status: v.pipe(v.string(), v.metadata({ examples: ['HOLDING'] })),
        canReStake: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      }),
    ),
    total: v.pipe(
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
  }),
})

export const getSapiV1SimpleEarnAccountHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    totalAmountInBTC: v.pipe(v.string(), v.metadata({ examples: ['0.01067982'] })),
    totalAmountInUSDT: v.pipe(v.string(), v.metadata({ examples: ['77.13289230'] })),
    totalFlexibleAmountInBTC: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
    totalFlexibleAmountInUSDT: v.pipe(v.string(), v.metadata({ examples: ['0.00000000'] })),
    totalLockedInBTC: v.pipe(v.string(), v.metadata({ examples: ['0.01067982'] })),
    totalLockedInUSDT: v.pipe(v.string(), v.metadata({ examples: ['77.13289230'] })),
  }),
})

export const getSapiV1SimpleEarnFlexibleHistorySubscriptionRecordHandler = defineHandler({
  query: v.object({
    productId: v.optional(v.string()),
    purchaseId: v.optional(v.string()),
    asset: v.optional(v.string()),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    current: v.optional(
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
    ),
    size: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    rows: v.array(
      v.object({
        amount: v.pipe(v.string(), v.metadata({ examples: ['100.00000000'] })),
        asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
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
          v.metadata({ examples: [1575018510000] }),
        ),
        purchaseId: v.pipe(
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
          v.metadata({ examples: [26055] }),
        ),
        productId: v.pipe(v.string(), v.metadata({ examples: ['USDT001'] })),
        type: v.pipe(
          v.string(),
          v.description(
            'AUTO for auto subscribe, NORMAL for normal subscription, CONVERT for Locked to Flexible, LOAN for flexible loan collateral, AI for Auto Invest subscribe, TRANSFER for Locked Savings to Flexible',
          ),
          v.metadata({ examples: ['AUTO'] }),
        ),
        sourceAccount: v.pipe(
          v.string(),
          v.description('SPOT, FUNDING, SPOTANDFUNDING'),
          v.metadata({ examples: ['SPOT'] }),
        ),
        amtFromSpot: v.pipe(
          v.string(),
          v.description('Display if sourceAccount is SPOTANDFUNDING '),
          v.metadata({ examples: ['30'] }),
        ),
        amtFromFunding: v.pipe(
          v.string(),
          v.description('Display if sourceAccount is SPOTANDFUNDING'),
          v.metadata({ examples: ['70'] }),
        ),
        status: v.pipe(
          v.string(),
          v.description('PURCHASING/SUCCESS/FAILED'),
          v.metadata({ examples: ['SUCCESS'] }),
        ),
      }),
    ),
    total: v.pipe(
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
  }),
})

export const getSapiV1SimpleEarnLockedHistorySubscriptionRecordHandler = defineHandler({
  query: v.object({
    purchaseId: v.optional(v.string()),
    asset: v.optional(v.string()),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    current: v.optional(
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
    ),
    size: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    rows: v.array(
      v.object({
        positionId: v.pipe(v.string(), v.metadata({ examples: ['123123'] })),
        purchaseId: v.pipe(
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
          v.metadata({ examples: [26055] }),
        ),
        projectId: v.pipe(v.string(), v.metadata({ examples: ['Axs*90'] })),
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
          v.metadata({ examples: [1575018510000] }),
        ),
        asset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        amount: v.pipe(v.string(), v.metadata({ examples: ['21312.23223'] })),
        lockPeriod: v.pipe(v.string(), v.metadata({ examples: ['30'] })),
        type: v.pipe(
          v.string(),
          v.description(
            'NORMAL for normal subscription, AUTO for auto-subscription order, ACTIVITY for activity order, TRIAL for trial fund order, RESTAKE for restake order',
          ),
          v.metadata({ examples: ['AUTO'] }),
        ),
        sourceAccount: v.pipe(
          v.string(),
          v.description('SPOT, FUNDING, SPOTANDFUNDING'),
          v.metadata({ examples: ['SPOT'] }),
        ),
        amtFromSpot: v.pipe(
          v.string(),
          v.description('Display if sourceAccount is SPOTANDFUNDING '),
          v.metadata({ examples: ['30'] }),
        ),
        amtFromFunding: v.pipe(
          v.string(),
          v.description('Display if sourceAccount is SPOTANDFUNDING'),
          v.metadata({ examples: ['70'] }),
        ),
        status: v.pipe(
          v.string(),
          v.description('PURCHASING/SUCCESS/FAILED'),
          v.metadata({ examples: ['SUCCESS'] }),
        ),
      }),
    ),
    total: v.pipe(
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
  }),
})

export const getSapiV1SimpleEarnFlexibleHistoryRedemptionRecordHandler = defineHandler({
  query: v.partial(
    v.object({
      productId: v.string(),
      redeemId: v.string(),
      asset: v.string(),
      startTime: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      endTime: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      current: v.pipe(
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
      size: v.pipe(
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
    }),
  ),
  response: v.object({
    rows: v.array(
      v.object({
        amount: v.pipe(v.string(), v.metadata({ examples: ['10.54000000'] })),
        asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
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
          v.metadata({ examples: [1577257222000] }),
        ),
        projectId: v.pipe(v.string(), v.metadata({ examples: ['USDT001'] })),
        redeemId: v.pipe(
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
          v.metadata({ examples: [40607] }),
        ),
        destAccount: v.pipe(
          v.string(),
          v.description('SPOT, FUNDING'),
          v.metadata({ examples: ['SPOT'] }),
        ),
        status: v.pipe(v.string(), v.metadata({ examples: ['PAID'] })),
      }),
    ),
    total: v.pipe(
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
  }),
})

export const getSapiV1SimpleEarnLockedHistoryRedemptionRecordHandler = defineHandler({
  query: v.object({
    positionId: v.optional(v.string()),
    redeemId: v.optional(v.string()),
    asset: v.optional(v.string()),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    current: v.optional(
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
    ),
    size: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    rows: v.array(
      v.object({
        positionId: v.pipe(v.string(), v.metadata({ examples: ['123123'] })),
        redeemId: v.pipe(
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
          v.metadata({ examples: [40607] }),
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
          v.metadata({ examples: [1575018510000] }),
        ),
        asset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        lockPeriod: v.pipe(v.string(), v.metadata({ examples: ['30'] })),
        amount: v.pipe(v.string(), v.metadata({ examples: ['21312.23223'] })),
        originalAmount: v.pipe(v.string(), v.metadata({ examples: ['21312.23223'] })),
        type: v.pipe(
          v.string(),
          v.description(
            'MATURE for redeem to Spot Wallet, NEW_TRANSFERRED for redeem to Flexible product, AHEAD for early redemption',
          ),
          v.metadata({ examples: ['MATURE'] }),
        ),
        deliverDate: v.pipe(v.string(), v.metadata({ examples: ['1575018510000'] })),
        lossAmount: v.pipe(
          v.string(),
          v.description('Loss of profit on early redemption'),
          v.metadata({ examples: ['0.00001232'] }),
        ),
        isComplete: v.pipe(v.boolean(), v.metadata({ examples: ['true,'] })),
        rewardAsset: v.pipe(v.string(), v.metadata({ examples: ['AXS'] })),
        rewardAmt: v.pipe(v.string(), v.metadata({ examples: ['5.17181528'] })),
        extraRewardAsset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        estExtraRewardAmt: v.pipe(v.string(), v.metadata({ examples: ['5.17181528'] })),
        status: v.pipe(v.string(), v.metadata({ examples: ['PAID'] })),
      }),
    ),
    total: v.pipe(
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
  }),
})

export const getSapiV1SimpleEarnFlexibleHistoryRewardsRecordHandler = defineHandler({
  query: v.object({
    productId: v.optional(v.string()),
    asset: v.optional(v.string()),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    type: v.string(),
  }),
  response: v.object({
    rows: v.array(
      v.object({
        asset: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
        rewards: v.pipe(v.string(), v.metadata({ examples: ['0.00006408'] })),
        projectId: v.pipe(v.string(), v.metadata({ examples: ['USDT001'] })),
        type: v.pipe(v.string(), v.metadata({ examples: ['BONUS'] })),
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
          v.metadata({ examples: [1577257222000] }),
        ),
      }),
    ),
    total: v.pipe(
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
  }),
})

export const getSapiV1SimpleEarnLockedHistoryRewardsRecordHandler = defineHandler({
  query: v.object({
    positionId: v.optional(v.string()),
    asset: v.optional(v.string()),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    size: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    rows: v.array(
      v.object({
        positionId: v.pipe(v.string(), v.metadata({ examples: ['123123'] })),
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
          v.metadata({ examples: [1577257222000] }),
        ),
        asset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        lockPeriod: v.pipe(v.string(), v.metadata({ examples: ['30'] })),
        amount: v.pipe(v.string(), v.metadata({ examples: ['21312.23223'] })),
      }),
    ),
    total: v.pipe(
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
  }),
})

export const postSapiV1SimpleEarnFlexibleSetAutoSubscribeHandler = defineHandler({
  query: v.object({
    productId: v.string(),
    autoSubscribe: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
})

export const postSapiV1SimpleEarnLockedSetAutoSubscribeHandler = defineHandler({
  query: v.object({
    positionId: v.string(),
    autoSubscribe: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
})

export const getSapiV1SimpleEarnFlexiblePersonalLeftQuotaHandler = defineHandler({
  query: v.object({
    productId: v.string(),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({ leftPersonalQuota: v.pipe(v.string(), v.metadata({ examples: ['1000'] })) }),
})

export const getSapiV1SimpleEarnLockedPersonalLeftQuotaHandler = defineHandler({
  query: v.object({
    projectId: v.string(),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({ leftPersonalQuota: v.pipe(v.string(), v.metadata({ examples: ['1000'] })) }),
})

export const getSapiV1SimpleEarnFlexibleSubscriptionPreviewHandler = defineHandler({
  query: v.object({
    productId: v.string(),
    amount: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    totalAmount: v.pipe(v.string(), v.metadata({ examples: ['1232.32230982'] })),
    rewardAsset: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
    airDropAsset: v.pipe(v.string(), v.metadata({ examples: ['BETH'] })),
    estDailyBonusRewards: v.pipe(v.string(), v.metadata({ examples: ['0.22759183'] })),
    estDailyRealTimeRewards: v.pipe(v.string(), v.metadata({ examples: ['0.22759183'] })),
    estDailyAirdropRewards: v.pipe(v.string(), v.metadata({ examples: ['0.22759183'] })),
  }),
})

export const getSapiV1SimpleEarnLockedSubscriptionPreviewHandler = defineHandler({
  query: v.object({
    projectId: v.string(),
    amount: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    autoSubscribe: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.array(
    v.object({
      rewardAsset: v.pipe(v.string(), v.metadata({ examples: ['AXS'] })),
      totalRewardAmt: v.pipe(v.string(), v.metadata({ examples: ['5.17181528'] })),
      extraRewardAsset: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
      estTotalExtraRewardAmt: v.pipe(v.string(), v.metadata({ examples: ['5.17181528'] })),
      nextPay: v.pipe(v.string(), v.metadata({ examples: ['1.29295383'] })),
      nextPayDate: v.pipe(v.string(), v.metadata({ examples: ['1646697600000'] })),
      valueDate: v.pipe(v.string(), v.metadata({ examples: ['1646697600000'] })),
      rewardsEndDate: v.pipe(v.string(), v.metadata({ examples: ['1651449600000'] })),
      deliverDate: v.pipe(v.string(), v.metadata({ examples: ['1651536000000'] })),
      nextSubscriptionDate: v.pipe(v.string(), v.metadata({ examples: ['1651536000000'] })),
    }),
  ),
})

export const getSapiV1SimpleEarnLockedSetRedeemOptionHandler = defineHandler({
  query: v.object({
    positionId: v.string(),
    redeemTo: v.optional(v.picklist(['SPOT', 'FLEXIBLE'])),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
})

export const getSapiV1SimpleEarnFlexibleHistoryRateHistoryHandler = defineHandler({
  query: v.object({
    productId: v.string(),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    current: v.optional(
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
    ),
    size: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    rows: v.array(
      v.object({
        productId: v.pipe(v.string(), v.metadata({ examples: ['BUSD001'] })),
        asset: v.pipe(v.string(), v.metadata({ examples: ['BUSD'] })),
        annualPercentageRate: v.pipe(v.string(), v.metadata({ examples: ['0.00006408'] })),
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
          v.metadata({ examples: [1577233578000] }),
        ),
      }),
    ),
    total: v.pipe(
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
  }),
})

export const getSapiV1SimpleEarnFlexibleHistoryCollateralRecordHandler = defineHandler({
  query: v.object({
    productId: v.optional(v.string()),
    startTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    current: v.optional(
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
    ),
    size: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    rows: v.array(
      v.object({
        amount: v.pipe(v.string(), v.metadata({ examples: ['100.00000000'] })),
        productId: v.pipe(v.string(), v.metadata({ examples: ['BUSD001'] })),
        asset: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
        createTime: v.pipe(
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
          v.metadata({ examples: [1575018510000] }),
        ),
        type: v.pipe(v.string(), v.metadata({ examples: ['REPAY'] })),
        productName: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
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
          v.metadata({ examples: [26055] }),
        ),
      }),
    ),
    total: v.pipe(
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
  }),
})

export const getSapiV1DciProductListHandler = defineHandler({
  query: v.object({
    optionType: v.picklist(['CALL', 'PUT']),
    exercisedCoin: v.string(),
    investCoin: v.string(),
    pageSize: v.optional(v.string()),
    pageIndex: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    total: v.pipe(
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
    list: v.array(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['741590'] })),
        investCoin: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
        exercisedCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        strikePrice: v.pipe(v.string(), v.metadata({ examples: ['380'] })),
        duration: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [4] }),
        ),
        settleDate: v.pipe(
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
          v.metadata({ examples: [1709020800000] }),
        ),
        purchaseDecimal: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [8] }),
        ),
        purchaseEndTime: v.pipe(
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
          v.metadata({ examples: [1708934400000] }),
        ),
        canPurchase: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        apr: v.pipe(v.string(), v.metadata({ examples: ['0.6076'] })),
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
          v.metadata({ examples: [8257205859] }),
        ),
        minAmount: v.pipe(v.string(), v.metadata({ examples: ['0.1'] })),
        maxAmount: v.pipe(v.string(), v.metadata({ examples: ['25265.7'] })),
        createTimestamp: v.pipe(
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
          v.metadata({ examples: [1708560084000] }),
        ),
        optionType: v.pipe(v.string(), v.metadata({ examples: ['PUT'] })),
        isAutoCompoundEnable: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        autoCompoundPlanList: v.pipe(
          v.array(v.string()),
          v.metadata({ examples: [['STANDARD', 'ADVANCE']] }),
        ),
      }),
    ),
  }),
})

export const postSapiV1DciProductSubscribeHandler = defineHandler({
  query: v.object({
    id: v.string(),
    orderId: v.string(),
    depositAmount: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    autoCompoundPlan: v.picklist(['NONE', 'STANDARD', 'ADVANCE']),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.pipe(
    v.looseObject({
      positionId: v.pipe(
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
        v.metadata({ examples: [10208824] }),
      ),
      investCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
      exercisedCoin: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
      subscriptionAmount: v.pipe(v.string(), v.metadata({ examples: ['0.002'] })),
      duration: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [4] }),
      ),
      autoCompoundPlan: v.pipe(
        v.string(),
        v.description(
          "STANDARD, ADVANCED, this field won't display when autocompound is set to None",
        ),
        v.metadata({ examples: ['STANDARD'] }),
      ),
      strikePrice: v.pipe(v.string(), v.metadata({ examples: ['380'] })),
      settleDate: v.pipe(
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
        v.metadata({ examples: [1709020800000] }),
      ),
      purchaseStatus: v.pipe(v.string(), v.metadata({ examples: ['PURCHASE_SUCCESS'] })),
      apr: v.pipe(v.string(), v.metadata({ examples: ['0.7397'] })),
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
        v.metadata({ examples: [8259117597] }),
      ),
      purchaseTime: v.pipe(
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
        v.metadata({ examples: [1708677583874] }),
      ),
      'optionType"': v.optional(v.pipe(v.string(), v.metadata({ examples: ['CALL'] }))),
    }),
    v.check((input) => ['optionType'].every((key) => key in input)),
  ),
})

export const getSapiV1DciProductPositionsHandler = defineHandler({
  query: v.object({
    status: v.optional(
      v.picklist([
        'PENDING',
        'PURCHASE_SUCCESS',
        'SETTLED',
        'PURCHASE_FAIL',
        'REFUNDING',
        'REFUND_SUCCESS',
        'SETTLING',
      ]),
    ),
    pageSize: v.optional(v.string()),
    pageIndex: v.optional(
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
    ),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    total: v.pipe(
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
    list: v.array(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['741590'] })),
        investCoin: v.pipe(v.string(), v.metadata({ examples: ['USDT'] })),
        exercisedCoin: v.pipe(v.string(), v.metadata({ examples: ['BNB'] })),
        subscriptionAmount: v.pipe(v.string(), v.metadata({ examples: ['0.5'] })),
        strikePrice: v.pipe(v.string(), v.metadata({ examples: ['380'] })),
        duration: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [4] }),
        ),
        settleDate: v.pipe(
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
          v.metadata({ examples: [1709020800000] }),
        ),
        purchaseStatus: v.pipe(v.string(), v.metadata({ examples: ['PURCHASE_SUCCESS'] })),
        apr: v.pipe(v.string(), v.metadata({ examples: ['0.0365'] })),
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
          v.metadata({ examples: [7973677530] }),
        ),
        purchaseEndTime: v.pipe(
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
          v.metadata({ examples: [1708329600000] }),
        ),
        optionType: v.pipe(v.string(), v.metadata({ examples: ['PUT'] })),
        autoCompoundPlan: v.pipe(v.string(), v.metadata({ examples: ['STANDARD'] })),
      }),
    ),
  }),
})

export const getSapiV1DciProductAccountsHandler = defineHandler({
  query: v.object({
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    totalAmountInBTC: v.pipe(
      v.string(),
      v.description('Total BTC amounts in Dual Investment'),
      v.metadata({ examples: ['0.01067982'] }),
    ),
    totalAmountInUSDT: v.pipe(
      v.string(),
      v.description('Total USDT equivalents in BTC in Dual Investment'),
      v.metadata({ examples: ['77.13289230'] }),
    ),
  }),
})

export const postSapiV1DciProductAutoCompoundEditStatusHandler = defineHandler({
  query: v.object({
    positionId: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    autoCompoundPlan: v.picklist(['NONE', 'STANDARD', 'ADVANCE']),
    recvWindow: v.optional(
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
    ),
    timestamp: v.pipe(
      v.string(),
      v.regex(/^-?\d+$/),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    signature: v.string(),
  }),
  response: v.object({
    positionId: v.pipe(v.string(), v.metadata({ examples: [123456789] })),
    autoCompoundPlan: v.pipe(
      v.string(),
      v.description('NONE, STANDARD, ADVANCED'),
      v.metadata({ examples: ['ADVANCED'] }),
    ),
  }),
})
