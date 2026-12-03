import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccountSchema = z.object({
  makerCommission: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [15] }),
  takerCommission: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [15] }),
  buyerCommission: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [0] }),
  sellerCommission: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [0] }),
  commissionRates: z.object({
    maker: z.string().meta({ examples: ['0.00150000'] }),
    taker: z.string().meta({ examples: ['0.00150000'] }),
    buyer: z.string().meta({ examples: ['0.00000000'] }),
    seller: z.string().meta({ examples: ['0.00000000'] }),
  }),
  canTrade: z.boolean(),
  canWithdraw: z.boolean(),
  canDeposit: z.boolean(),
  brokered: z.boolean().meta({ examples: [false] }),
  requireSelfTradePrevention: z.boolean().meta({ examples: [false] }),
  preventSor: z.boolean().meta({ examples: [false] }),
  updateTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [123456789] }),
  accountType: z.string().meta({ examples: ['SPOT'] }),
  balances: z.array(
    z.object({
      asset: z.string().meta({ examples: ['BTC'] }),
      free: z.string().meta({ examples: ['4723846.89208129'] }),
      locked: z.string().meta({ examples: ['0.00000000'] }),
    }),
  ),
  permissions: z.array(z.string().meta({ examples: ['SPOT'] })),
  uid: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [354937868] }),
})

export type Account = z.infer<typeof AccountSchema>

export const OrderSchema = z.object({
  symbol: z.string().meta({ examples: ['BNBBTC'] }),
  origClientOrderId: z.string().meta({ examples: ['msXkySR3u5uYwpvRMFsi3u'] }),
  orderId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [28] }),
  orderListId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unless OCO, value will be -1', examples: [-1] }),
  clientOrderId: z.string().meta({ examples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
  transactTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1507725176595] }),
  price: z.string().meta({ examples: ['1.00000000'] }),
  origQty: z.string().meta({ examples: ['10.00000000'] }),
  executedQty: z.string().meta({ examples: ['10.00000000'] }),
  cummulativeQuoteQty: z.string().meta({ examples: ['10.00000000'] }),
  status: z.string().meta({ examples: ['FILLED'] }),
  timeInForce: z.string().meta({ examples: ['GTC'] }),
  type: z.string().meta({ examples: ['LIMIT'] }),
  side: z.string().meta({ examples: ['SELL'] }),
  selfTradePreventionMode: z.string().meta({ examples: ['NONE'] }),
})

export type Order = z.infer<typeof OrderSchema>

export const OcoOrderSchema = z.object({
  orderListId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1929] }),
  contingencyType: z.string().meta({ examples: ['OCO'] }),
  listStatusType: z.string().meta({ examples: ['ALL_DONE'] }),
  listOrderStatus: z.string().meta({ examples: ['ALL_DONE'] }),
  listClientOrderId: z.string().meta({ examples: ['C3wyj4WVEktd7u9aVBRXcN'] }),
  transactionTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1574040868128] }),
  symbol: z.string().meta({ examples: ['BNBBTC'] }),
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
          { symbol: 'BNBBTC', orderId: 2, clientOrderId: 'pO9ufTiFGg3nw2fOdgeOXa' },
          { symbol: 'BNBBTC', orderId: 3, clientOrderId: 'TXOvglzXuaubXAaENpaRCB' },
        ],
      ],
    }),
  orderReports: z
    .array(
      z.object({
        symbol: z.string(),
        origClientOrderId: z.string(),
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        orderListId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        clientOrderId: z.string(),
        price: z.string(),
        origQty: z.string(),
        executedQty: z.string(),
        cummulativeQuoteQty: z.string(),
        status: z.string(),
        timeInForce: z.string(),
        type: z.string(),
        side: z.string(),
        stopPrice: z.string(),
        selfTradePreventionMode: z.string(),
        transactTime: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .meta({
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
})

export type OcoOrder = z.infer<typeof OcoOrderSchema>

export const MarginOcoOrderSchema = z.object({
  orderListId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [0] }),
  contingencyType: z.string().meta({ examples: ['OCO'] }),
  listStatusType: z.string().meta({ examples: ['ALL_DONE'] }),
  listOrderStatus: z.string().meta({ examples: ['ALL_DONE'] }),
  listClientOrderId: z.string().meta({ examples: ['C3wyj4WVEktd7u9aVBRXcN'] }),
  transactionTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1574040868128] }),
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
            { symbol: 'BNBUSDT', orderId: 2, clientOrderId: 'pO9ufTiFGg3nw2fOdgeOXa' },
            { symbol: 'BNBUSDT', orderId: 3, clientOrderId: 'TXOvglzXuaubXAaENpaRCB' },
          ],
        ],
      }),
  ),
  orderReports: z.array(
    z
      .object({
        symbol: z.string(),
        origClientOrderId: z.string(),
        orderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        orderListId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        clientOrderId: z.string(),
        price: z.string(),
        origQty: z.string(),
        executedQty: z.string(),
        cummulativeQuoteQty: z.string(),
        status: z.string(),
        timeInForce: z.string(),
        type: z.string(),
        side: z.string(),
        stopPrice: z.string(),
      })
      .meta({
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
})

export type MarginOcoOrder = z.infer<typeof MarginOcoOrderSchema>

export const OrderDetailsSchema = z.object({
  symbol: z.string().meta({ examples: ['LTCBTC'] }),
  orderId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1] }),
  orderListId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Unless OCO, value will be -1', examples: [-1] }),
  clientOrderId: z.string().meta({ examples: ['myOrder1'] }),
  price: z.string().meta({ examples: ['0.1'] }),
  origQty: z.string().meta({ examples: ['1.0'] }),
  executedQty: z.string().meta({ examples: ['0.0'] }),
  cummulativeQuoteQty: z.string().meta({ examples: ['0.0'] }),
  status: z.string().meta({ examples: ['NEW'] }),
  timeInForce: z.string().meta({ examples: ['GTC'] }),
  type: z.string().meta({ examples: ['LIMIT'] }),
  side: z.string().meta({ examples: ['BUY'] }),
  stopPrice: z.string().meta({ examples: ['0.0'] }),
  icebergQty: z.string().meta({ examples: ['0.0'] }),
  time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1499827319559] }),
  updateTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1499827319559] }),
  isWorking: z.boolean(),
  workingTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1499827319559] }),
  origQuoteOrderQty: z.string().meta({ examples: ['0.00000000'] }),
  selfTradePreventionMode: z.string().meta({ examples: ['NONE'] }),
  preventedMatchId: z
    .int()
    .meta({ examples: [0] })
    .exactOptional(),
  preventedQuantity: z
    .string()
    .meta({ examples: ['1.200000'] })
    .exactOptional(),
})

export type OrderDetails = z.infer<typeof OrderDetailsSchema>

export const OrderResponseAckSchema = z.object({
  symbol: z.string().meta({ examples: ['BTCUSDT'] }),
  orderId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [28] }),
  orderListId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [-1] }),
  clientOrderId: z.string().meta({ examples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
  transactTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1507725176595] }),
})

export type OrderResponseAck = z.infer<typeof OrderResponseAckSchema>

export const OrderResponseResultSchema = z.object({
  symbol: z.string().meta({ examples: ['BTCUSDT'] }),
  orderId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [28] }),
  orderListId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [-1] }),
  clientOrderId: z.string().meta({ examples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
  transactTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1507725176595] }),
  price: z.string().meta({ examples: ['0.00000000'] }),
  origQty: z.string().meta({ examples: ['10.00000000'] }),
  executedQty: z.string().meta({ examples: ['10.00000000'] }),
  cummulativeQuoteQty: z.string().meta({ examples: ['10.00000000'] }),
  status: z.string().meta({ examples: ['FILLED'] }),
  timeInForce: z.string().meta({ examples: ['GTC'] }),
  type: z.string().meta({ examples: ['MARKET'] }),
  side: z.string().meta({ examples: ['SELL'] }),
  strategyId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1] })
    .exactOptional(),
  strategyType: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1000000] })
    .exactOptional(),
  workingTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1507725176595] }),
  selfTradePreventionMode: z.string().meta({ examples: ['NONE'] }),
})

export type OrderResponseResult = z.infer<typeof OrderResponseResultSchema>

export const OrderResponseFullSchema = z.object({
  symbol: z.string().meta({ examples: ['BTCUSDT'] }),
  orderId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [28] }),
  orderListId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [-1] }),
  clientOrderId: z.string().meta({ examples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
  transactTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1507725176595] }),
  price: z.string().meta({ examples: ['0.00000000'] }),
  origQty: z.string().meta({ examples: ['10.00000000'] }),
  executedQty: z.string().meta({ examples: ['10.00000000'] }),
  cummulativeQuoteQty: z.string().meta({ examples: ['10.00000000'] }),
  status: z.string().meta({ examples: ['FILLED'] }),
  timeInForce: z.string().meta({ examples: ['GTC'] }),
  type: z.string().meta({ examples: ['MARKET'] }),
  side: z.string().meta({ examples: ['SELL'] }),
  strategyId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1] })
    .exactOptional(),
  strategyType: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1000000] })
    .exactOptional(),
  workingTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1507725176595] }),
  selfTradePreventionMode: z.string().meta({ examples: ['NONE'] }),
  fills: z.array(
    z.object({
      price: z.string().meta({ examples: ['4000.00000000'] }),
      qty: z.string().meta({ examples: ['1.00000000'] }),
      commission: z.string().meta({ examples: ['4.00000000'] }),
      commissionAsset: z.string().meta({ examples: ['USDT'] }),
    }),
  ),
})

export type OrderResponseFull = z.infer<typeof OrderResponseFullSchema>

export const MarginOrderSchema = z.object({
  symbol: z.string().meta({ examples: ['LTCBTC'] }),
  orderId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [28] }),
  origClientOrderId: z.string().meta({ examples: ['msXkySR3u5uYwpvRMFsi3u'] }),
  clientOrderId: z.string().meta({ examples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
  price: z.string().meta({ examples: ['1.00000000'] }),
  origQty: z.string().meta({ examples: ['10.00000000'] }),
  executedQty: z.string().meta({ examples: ['8.00000000'] }),
  cummulativeQuoteQty: z.string().meta({ examples: ['8.00000000'] }),
  status: z.string().meta({ examples: ['CANCELED'] }),
  timeInForce: z.string().meta({ examples: ['GTC'] }),
  type: z.string().meta({ examples: ['LIMIT'] }),
  side: z.string().meta({ examples: ['SELL'] }),
})

export type MarginOrder = z.infer<typeof MarginOrderSchema>

export const MarginOrderDetailSchema = z.object({
  clientOrderId: z.string().meta({ examples: ['ZwfQzuDIGpceVhKW5DvCmO'] }),
  cummulativeQuoteQty: z.string().meta({ examples: ['0.00000000'] }),
  executedQty: z.string().meta({ examples: ['0.00000000'] }),
  icebergQty: z.string().meta({ examples: ['0.00000000'] }),
  isWorking: z.boolean(),
  orderId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [213205622] }),
  origQty: z.string().meta({ examples: ['0.30000000'] }),
  price: z.string().meta({ examples: ['0.00493630'] }),
  side: z.string().meta({ examples: ['SELL'] }),
  status: z.string().meta({ examples: ['NEW'] }),
  stopPrice: z.string().meta({ examples: ['0.00000000'] }),
  symbol: z.string().meta({ examples: ['BNBBTC'] }),
  isIsolated: z.boolean(),
  time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1562133008725] }),
  timeInForce: z.string().meta({ examples: ['GTC'] }),
  type: z.string().meta({ examples: ['LIMIT'] }),
  updateTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1562133008725] }),
  selfTradePreventionMode: z.string().meta({ examples: ['NONE'] }),
})

export type MarginOrderDetail = z.infer<typeof MarginOrderDetailSchema>

export const CanceledMarginOrderDetailSchema = z.object({
  symbol: z.string().meta({ examples: ['BNBUSDT'] }),
  isIsolated: z.boolean(),
  origClientOrderId: z.string().meta({ examples: ['E6APeyTJvkMvLMYMqu1KQ4'] }),
  orderId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [11] }),
  orderListId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [-1] }),
  clientOrderId: z.string().meta({ examples: ['pXLV6Hz6mprAcVYpVMTGgx'] }),
  price: z.string().meta({ examples: ['0.089853'] }),
  origQty: z.string().meta({ examples: ['0.178622'] }),
  executedQty: z.string().meta({ examples: ['0.000000'] }),
  cummulativeQuoteQty: z.string().meta({ examples: ['0.000000'] }),
  status: z.string().meta({ examples: ['CANCELED'] }),
  timeInForce: z.string().meta({ examples: ['GTC'] }),
  type: z.string().meta({ examples: ['LIMIT'] }),
  side: z.string().meta({ examples: ['BUY'] }),
})

export type CanceledMarginOrderDetail = z.infer<typeof CanceledMarginOrderDetailSchema>

export const MarginOrderResponseAckSchema = z.object({
  symbol: z.string().meta({ examples: ['BTCUSDT'] }),
  orderId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [28] }),
  clientOrderId: z.string().meta({ examples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
  isIsolated: z.boolean(),
  transactTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1507725176595] }),
})

export type MarginOrderResponseAck = z.infer<typeof MarginOrderResponseAckSchema>

export const MarginOrderResponseResultSchema = z.object({
  symbol: z.string().meta({ examples: ['BTCUSDT'] }),
  orderId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [28] }),
  clientOrderId: z.string().meta({ examples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
  transactTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1507725176595] }),
  price: z.string().meta({ examples: ['1.00000000'] }),
  origQty: z.string().meta({ examples: ['10.00000000'] }),
  executedQty: z.string().meta({ examples: ['10.00000000'] }),
  cummulativeQuoteQty: z.string().meta({ examples: ['10.00000000'] }),
  status: z.string().meta({ examples: ['FILLED'] }),
  timeInForce: z.string().meta({ examples: ['GTC'] }),
  type: z.string().meta({ examples: ['MARKET'] }),
  isIsolated: z.boolean(),
  side: z.string().meta({ examples: ['SELL'] }),
})

export type MarginOrderResponseResult = z.infer<typeof MarginOrderResponseResultSchema>

export const MarginOrderResponseFullSchema = z.object({
  symbol: z.string().meta({ examples: ['BTCUSDT'] }),
  orderId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [28] }),
  clientOrderId: z.string().meta({ examples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
  transactTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1507725176595] }),
  price: z.string().meta({ examples: ['1.00000000'] }),
  origQty: z.string().meta({ examples: ['10.00000000'] }),
  executedQty: z.string().meta({ examples: ['10.00000000'] }),
  cummulativeQuoteQty: z.string().meta({ examples: ['10.00000000'] }),
  status: z.string().meta({ examples: ['FILLED'] }),
  timeInForce: z.string().meta({ examples: ['GTC'] }),
  type: z.string().meta({ examples: ['MARKET'] }),
  side: z.string().meta({ examples: ['SELL'] }),
  marginBuyBorrowAmount: z
    .number()
    .meta({ description: 'will not return if no margin trade happens', examples: [5] }),
  marginBuyBorrowAsset: z
    .string()
    .meta({ description: 'will not return if no margin trade happens', examples: ['BTC'] }),
  isIsolated: z.boolean(),
  fills: z.array(
    z.object({
      price: z.string().meta({ examples: ['4000.00000000'] }),
      qty: z.string().meta({ examples: ['1.00000000'] }),
      commission: z.string().meta({ examples: ['4.00000000'] }),
      commissionAsset: z.string().meta({ examples: ['USDT'] }),
    }),
  ),
})

export type MarginOrderResponseFull = z.infer<typeof MarginOrderResponseFullSchema>

export const MarginTradeSchema = z.object({
  commission: z.string().meta({ examples: ['0.00006000'] }),
  commissionAsset: z.string().meta({ examples: ['BTC'] }),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [28] }),
  isBestMatch: z.boolean(),
  isBuyer: z.boolean(),
  isMaker: z.boolean(),
  orderId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [28] }),
  price: z.string().meta({ examples: ['0.02000000'] }),
  qty: z.string().meta({ examples: ['1.02000000'] }),
  symbol: z.string().meta({ examples: ['BNBBTC'] }),
  isIsolated: z.boolean().meta({ examples: [false] }),
  time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1507725176595] }),
})

export type MarginTrade = z.infer<typeof MarginTradeSchema>

export const MarginTransferDetailsSchema = z.object({
  rows: z.array(
    z.object({
      amount: z.string().meta({ examples: ['0.10000000'] }),
      asset: z.string().meta({ examples: ['BNB'] }),
      status: z.string().meta({ examples: ['CONFIRMED'] }),
      timestamp: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [1566898617000] }),
      txId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [5240372201] }),
      type: z
        .string()
        .meta({ examples: ['ROLL_IN'] })
        .exactOptional(),
      transFrom: z.string().meta({ examples: ['SPOT'] }),
      transTo: z.string().meta({ examples: ['ISOLATED_MARGIN'] }),
    }),
  ),
  total: z.int32().meta({ examples: [1] }),
})

export type MarginTransferDetails = z.infer<typeof MarginTransferDetailsSchema>

export const IsolatedMarginAccountInfoSchema = z.object({
  assets: z.array(
    z.object({
      baseAsset: z.object({
        asset: z.string().meta({ examples: ['BTC'] }),
        borrowEnabled: z.boolean(),
        borrowed: z.string().meta({ examples: ['0.00000000'] }),
        free: z.string().meta({ examples: ['0.00000000'] }),
        interest: z.string().meta({ examples: ['0.00000000'] }),
        locked: z.string().meta({ examples: ['0.00000000'] }),
        netAsset: z.string().meta({ examples: ['0.00000000'] }),
        netAssetOfBtc: z.string().meta({ examples: ['0.00000000'] }),
        repayEnabled: z.boolean(),
        totalAsset: z.string().meta({ examples: ['0.00000000'] }),
      }),
      quoteAsset: z.object({
        asset: z.string().meta({ examples: ['USDT'] }),
        borrowEnabled: z.boolean(),
        borrowed: z.string().meta({ examples: ['0.00000000'] }),
        free: z.string().meta({ examples: ['0.00000000'] }),
        interest: z.string().meta({ examples: ['0.00000000'] }),
        locked: z.string().meta({ examples: ['0.00000000'] }),
        netAsset: z.string().meta({ examples: ['0.00000000'] }),
        netAssetOfBtc: z.string().meta({ examples: ['0.00000000'] }),
        repayEnabled: z.boolean(),
        totalAsset: z.string().meta({ examples: ['0.00000000'] }),
      }),
      symbol: z.string().meta({ examples: ['BTCUSDT'] }),
      isolatedCreated: z.boolean(),
      enabled: z.boolean().meta({ description: 'true-enabled, false-disabled' }),
      marginLevel: z.string().meta({ examples: ['0.00000000'] }),
      marginLevelStatus: z
        .string()
        .meta({
          description:
            '"EXCESSIVE", "NORMAL", "MARGIN_CALL", "PRE_LIQUIDATION", "FORCE_LIQUIDATION"',
          examples: ['EXCESSIVE'],
        }),
      marginRatio: z.string().meta({ examples: ['0.00000000'] }),
      indexPrice: z.string().meta({ examples: ['10000.00000000'] }),
      liquidatePrice: z.string().meta({ examples: ['1000.00000000'] }),
      liquidateRate: z.string().meta({ examples: ['1.00000000'] }),
      tradeEnabled: z.boolean(),
    }),
  ),
  totalAssetOfBtc: z.string().meta({ examples: ['0.00000000'] }),
  totalLiabilityOfBtc: z.string().meta({ examples: ['0.00000000'] }),
  totalNetAssetOfBtc: z.string().meta({ examples: ['0.00000000'] }),
})

export type IsolatedMarginAccountInfo = z.infer<typeof IsolatedMarginAccountInfoSchema>

export const BookTickerSchema = z.object({
  symbol: z.string().meta({ examples: ['BNBBTC'] }),
  bidPrice: z.string().meta({ examples: ['16.36240000'] }),
  bidQty: z.string().meta({ examples: ['256.78000000'] }),
  askPrice: z.string().meta({ examples: ['16.36450000'] }),
  askQty: z.string().meta({ examples: ['12.56000000'] }),
})

export type BookTicker = z.infer<typeof BookTickerSchema>

export const BookTickerListSchema = z.array(BookTickerSchema)

export type BookTickerList = z.infer<typeof BookTickerListSchema>

export const PriceTickerSchema = z.object({
  symbol: z.string().meta({ examples: ['BNBBTC'] }),
  price: z.string().meta({ examples: ['0.17160000'] }),
})

export type PriceTicker = z.infer<typeof PriceTickerSchema>

export const PriceTickerListSchema = z.array(PriceTickerSchema)

export type PriceTickerList = z.infer<typeof PriceTickerListSchema>

export const RepaymentInfoSchema = z.object({
  loanCoin: z.string().meta({ examples: ['BUSD'] }),
  remainingPrincipal: z.string().meta({ examples: ['100.5'] }),
  remainingInterest: z.string().meta({ examples: ['0'] }),
  collateralCoin: z.string().meta({ examples: ['BNB'] }),
  remainingCollateral: z.string().meta({ examples: ['5.253'] }),
  currentLTV: z.string().meta({ examples: ['0.25'] }),
  repayStatus: z.string().meta({ examples: ['Repaying'] }),
})

export type RepaymentInfo = z.infer<typeof RepaymentInfoSchema>

export const RepaymentInfo2Schema = z.object({
  loanCoin: z.string().meta({ examples: ['BUSD'] }),
  collateralCoin: z.string().meta({ examples: ['BNB'] }),
  repayStatus: z.string().meta({ examples: ['Repaying'] }),
})

export type RepaymentInfo2 = z.infer<typeof RepaymentInfo2Schema>

export const TickerSchema = z.object({
  symbol: z.string().meta({ examples: ['BNBBTC'] }),
  priceChange: z.string().meta({ examples: ['0.17160000'] }),
  priceChangePercent: z.string().meta({ examples: ['1.060'] }),
  prevClosePrice: z.string().meta({ examples: ['16.35920000'] }),
  lastPrice: z.string().meta({ examples: ['27.84000000'] }),
  bidPrice: z.string().meta({ examples: ['16.34488284'] }),
  bidQty: z.string().meta({ examples: ['16.34488284'] }),
  askPrice: z.string().meta({ examples: ['16.35920000'] }),
  askQty: z.string().meta({ examples: ['25.06000000'] }),
  openPrice: z.string().meta({ examples: ['16.18760000'] }),
  highPrice: z.string().meta({ examples: ['16.55000000'] }),
  lowPrice: z.string().meta({ examples: ['16.16940000'] }),
  volume: z.string().meta({ examples: ['1678279.95000000'] }),
  quoteVolume: z.string().meta({ examples: ['27431289.14792300'] }),
  openTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1592808788637] }),
  closeTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1592895188637] }),
  firstId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [62683296] }),
  lastId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [62739253] }),
  count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [55958] }),
})

export type Ticker = z.infer<typeof TickerSchema>

export const TickerListSchema = z.array(TickerSchema)

export type TickerList = z.infer<typeof TickerListSchema>

export const DayTickerSchema = z.object({
  symbol: z.string().meta({ examples: ['BTCUSDT'] }),
  priceChange: z
    .string()
    .meta({ description: 'Absolute price change', examples: ['-83.13000000'] }),
  priceChangePercent: z
    .string()
    .meta({ description: 'Relative price change in percent', examples: ['-0.317'] }),
  weightedAvgPrice: z
    .string()
    .meta({ description: 'quoteVolume / volume', examples: ['26234.58803036'] }),
  openPrice: z.string().meta({ examples: ['26304.80000000'] }),
  highPrice: z.string().meta({ examples: ['26397.46000000'] }),
  lowPrice: z.string().meta({ examples: ['26088.34000000'] }),
  lastPrice: z.string().meta({ examples: ['26221.67000000'] }),
  volume: z.string().meta({ description: 'Volume in base asset', examples: ['18495.35066000'] }),
  quoteVolume: z
    .string()
    .meta({ description: 'Volume in quote asset', examples: ['485217905.04210480'] }),
  openTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1695686400000] }),
  closeTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1695772799999] }),
  firstId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Trade ID of the first trade in the interval', examples: [3220151555] }),
  lastId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Trade ID of the last trade in the interval', examples: [3220849281] }),
  count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Number of trades in the interval', examples: [697727] }),
})

export type DayTicker = z.infer<typeof DayTickerSchema>

export const DayTickerListSchema = z.array(DayTickerSchema)

export type DayTickerList = z.infer<typeof DayTickerListSchema>

export const MyTradeSchema = z.object({
  symbol: z.string().meta({ examples: ['BNBBTC'] }),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Trade id', examples: [28457] }),
  orderId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [100234] }),
  orderListId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [-1] }),
  price: z.string().meta({ description: 'Price', examples: ['4.00000100'] }),
  qty: z.string().meta({ description: 'Amount of base asset', examples: ['12.00000000'] }),
  quoteQty: z.string().meta({ description: 'Amount of quote asset', examples: ['48.000012'] }),
  commission: z.string().meta({ examples: ['10.10000000'] }),
  commissionAsset: z.string().meta({ examples: ['BNB'] }),
  time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Trade timestamp', examples: [1499865549590] }),
  isBuyer: z.boolean().meta({ examples: [false] }),
  isMaker: z.boolean().meta({ examples: [false] }),
  isBestMatch: z.boolean(),
})

export type MyTrade = z.infer<typeof MyTradeSchema>

export const TransactionSchema = z.object({
  tranId: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'transaction id', examples: [345196462] }),
})

export type Transaction = z.infer<typeof TransactionSchema>

export const TradeSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'trade id', examples: [345196462] }),
  price: z.string().meta({ description: 'price', examples: ['9638.99000000'] }),
  qty: z.string().meta({ description: 'amount of base asset', examples: ['0.02077200'] }),
  quoteQty: z.string().meta({ description: 'amount of quote asset', examples: ['0.02077200'] }),
  time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'Trade executed timestamp, as same as `T` in the stream',
      examples: [1592887772684],
    }),
  isBuyerMaker: z.boolean(),
  isBestMatch: z.boolean(),
})

export type Trade = z.infer<typeof TradeSchema>

export const AggTradeSchema = z.object({
  a: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Aggregate tradeId', examples: [26129] }),
  p: z.string().meta({ description: 'Price', examples: ['0.01633102'] }),
  q: z.string().meta({ description: 'Quantity', examples: ['4.70443515'] }),
  f: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'First tradeId', examples: [27781] }),
  l: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Last tradeId', examples: [27781] }),
  T: z.boolean().meta({ description: 'Timestamp', examples: [1498793709153] }),
  m: z.boolean().meta({ description: 'Was the buyer the maker?' }),
  M: z.boolean().meta({ description: 'Was the trade the best price match?' }),
})

export type AggTrade = z.infer<typeof AggTradeSchema>

export const BnbBurnStatusSchema = z.object({
  spotBNBBurn: z.boolean(),
  interestBNBBurn: z.boolean().meta({ examples: [false] }),
})

export type BnbBurnStatus = z.infer<typeof BnbBurnStatusSchema>

export const SnapshotSpotSchema = z.object({
  code: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [200] }),
  msg: z.string().meta({ examples: [''] }),
  snapshotVos: z.array(
    z.object({
      data: z.object({
        balances: z.array(
          z.object({
            asset: z.string().meta({ examples: ['BTC'] }),
            free: z.string().meta({ examples: ['0.2'] }),
            locked: z.string().meta({ examples: ['0.001'] }),
          }),
        ),
        totalAssetOfBtc: z.string().meta({ examples: ['0.09905021'] }),
      }),
      type: z.string().meta({ examples: ['spot'] }),
      updateTime: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [1576281599000] }),
    }),
  ),
})

export type SnapshotSpot = z.infer<typeof SnapshotSpotSchema>

export const SnapshotMarginSchema = z.object({
  code: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [200] }),
  msg: z.string().meta({ examples: [''] }),
  snapshotVos: z.array(
    z.object({
      data: z.object({
        marginLevel: z.string().meta({ examples: ['2748.02909813'] }),
        totalAssetOfBtc: z.string().meta({ examples: ['0.00274803'] }),
        totalLiabilityOfBtc: z.string().meta({ examples: ['0.00000100'] }),
        totalNetAssetOfBtc: z.string().meta({ examples: ['0.00274750'] }),
        userAssets: z.array(
          z.object({
            asset: z.string().meta({ examples: ['XRP'] }),
            borrowed: z.string().meta({ examples: ['0.00000000'] }),
            free: z.string().meta({ examples: ['1.00000000'] }),
            interest: z.string().meta({ examples: ['0.00000000'] }),
            locked: z.string().meta({ examples: ['0.00000000'] }),
            netAsset: z.string().meta({ examples: ['1.00000000'] }),
          }),
        ),
      }),
      type: z.string().meta({ examples: ['margin'] }),
      updateTime: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [1576281599000] }),
    }),
  ),
})

export type SnapshotMargin = z.infer<typeof SnapshotMarginSchema>

export const SnapshotFuturesSchema = z.object({
  code: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [200] }),
  msg: z.string().meta({ examples: [''] }),
  snapshotVos: z.array(
    z.object({
      data: z.object({
        assets: z.array(
          z.object({
            asset: z.string().meta({ examples: ['USDT'] }),
            marginBalance: z.string().meta({ examples: ['118.99782335'] }),
            walletBalance: z.string().meta({ examples: ['120.23811389'] }),
          }),
        ),
        position: z.array(
          z.object({
            entryPrice: z.string().meta({ examples: ['7130.41000000'] }),
            markPrice: z.string().meta({ examples: ['7257.66239673'] }),
            positionAmt: z.string().meta({ examples: ['0.01000000'] }),
            symbol: z.string().meta({ examples: ['BTCUSDT'] }),
            unRealizedProfit: z.string().meta({ examples: ['1.24029054'] }),
          }),
        ),
      }),
      type: z.string().meta({ examples: ['futures'] }),
      updateTime: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [1576281599000] }),
    }),
  ),
})

export type SnapshotFutures = z.infer<typeof SnapshotFuturesSchema>

export const SubAccountUSDTFuturesDetailsSchema = z.object({
  futureAccountResp: z.object({
    email: z.string().meta({ examples: ['abc@test.com'] }),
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
})

export type SubAccountUSDTFuturesDetails = z.infer<typeof SubAccountUSDTFuturesDetailsSchema>

export const SubAccountCOINFuturesDetailsSchema = z.object({
  email: z.string().meta({ examples: ['abc@test.com'] }),
  assets: z.array(
    z.object({
      asset: z.string().meta({ examples: ['BTC'] }),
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
  updateTime: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ examples: [1598959682001] }),
})

export type SubAccountCOINFuturesDetails = z.infer<typeof SubAccountCOINFuturesDetailsSchema>

export const SubAccountUSDTFuturesSummarySchema = z.object({
  futureAccountSummaryResp: z.object({
    totalInitialMargin: z.string().meta({ examples: ['9.83137400'] }),
    totalMaintenanceMargin: z.string().meta({ examples: ['0.41568700'] }),
    totalMarginBalance: z.string().meta({ examples: ['23.03235621'] }),
    totalOpenOrderInitialMargin: z.string().meta({ examples: ['9.00000000'] }),
    totalPositionInitialMargin: z.string().meta({ examples: ['0.83137400'] }),
    totalUnrealizedProfit: z.string().meta({ examples: ['0.03219710'] }),
    totalWalletBalance: z.string().meta({ examples: ['22.15879444'] }),
    asset: z.string().meta({ description: 'The sum of BUSD and USDT', examples: ['USD'] }),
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
        asset: z.string().meta({ description: 'The sum of BUSD and USDT', examples: ['USD'] }),
      }),
    ),
  }),
})

export type SubAccountUSDTFuturesSummary = z.infer<typeof SubAccountUSDTFuturesSummarySchema>

export const SubAccountCOINFuturesSummarySchema = z.object({
  deliveryAccountSummaryResp: z.object({
    totalMarginBalanceOfBTC: z.string().meta({ examples: [25.03221121] }),
    totalUnrealizedProfitOfBTC: z.string().meta({ examples: [0.1223341] }),
    totalWalletBalanceOfBTC: z.string().meta({ examples: [22.15879444] }),
    asset: z.string().meta({ examples: ['BTC'] }),
    subAccountList: z.array(
      z.object({
        email: z.string().meta({ examples: ['123@test.com'] }),
        totalMarginBalance: z.string().meta({ examples: [22.12659734] }),
        totalUnrealizedProfit: z.string().meta({ examples: [0] }),
        totalWalletBalance: z.string().meta({ examples: [22.12659734] }),
        asset: z.string().meta({ examples: ['BTC'] }),
      }),
    ),
  }),
})

export type SubAccountCOINFuturesSummary = z.infer<typeof SubAccountCOINFuturesSummarySchema>

export const SubAccountUSDTFuturesPositionRiskSchema = z.object({
  futurePositionRiskVos: z.array(
    z.object({
      entryPrice: z.string().meta({ examples: ['9975.12000'] }),
      leverage: z.string().meta({ description: 'current initial leverage', examples: ['50'] }),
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
})

export type SubAccountUSDTFuturesPositionRisk = z.infer<
  typeof SubAccountUSDTFuturesPositionRiskSchema
>

export const SubAccountCOINFuturesPositionRiskSchema = z.object({
  deliveryPositionRiskVos: z.array(
    z.object({
      entryPrice: z.string().meta({ examples: ['9975.12000'] }),
      markPrice: z.string().meta({ examples: ['9973.50770517'] }),
      leverage: z.string().meta({ examples: ['20'] }),
      isolated: z.string().meta({ examples: [false] }),
      isolatedWallet: z.string().meta({ examples: ['9973.50770517'] }),
      isolatedMargin: z.string().meta({ examples: ['0.00000000'] }),
      isAutoAddMargin: z.string().meta({ examples: ['false'] }),
      positionSide: z.string().meta({ examples: ['BOTH'] }),
      positionAmount: z.string().meta({ examples: ['1.230'] }),
      symbol: z.string().meta({ examples: ['BTCUSD_201225'] }),
      unrealizedProfit: z.string().meta({ examples: ['-0.01612295'] }),
    }),
  ),
})

export type SubAccountCOINFuturesPositionRisk = z.infer<
  typeof SubAccountCOINFuturesPositionRiskSchema
>

export const ErrorSchema = z.object({
  code: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Error code' }),
  msg: z.string().meta({ description: 'Error message', examples: ['error message'] }),
})

export type Error = z.infer<typeof ErrorSchema>

export const GetCrossMargingTransferHistoryTypeParamsSchema = z.enum(['ROLL_IN', 'ROLL_OUT'])
export const SpotBNBBurnParamsSchema = z.enum(['true', 'false']).meta({ examples: ['true'] })
export const InterestBNBBurnParamsSchema = z.enum(['true', 'false']).meta({ examples: ['false'] })
export const DepositHistoryParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.int32(),
)
export const WithdrawHistoryParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.int32().min(0).max(6),
)
export const QueryConvertTransferParamsSchema = z.enum(['MAIN', 'CARD'])
export const QuerySubAccountListParamsSchema = z.enum(['true', 'false'])
export const AssetParamsSchema = z.string().meta({ examples: ['BTC'] })
export const AmountParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  )
  .meta({ examples: ['1.01'] })
export const CurrentParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32(),
  )
  .meta({ examples: [1] })
export const OptionalCoinParamsSchema = z.string().meta({ examples: ['BNB'] })
export const CoinParamsSchema = z.string().meta({ examples: ['BNB'] })
export const SideParamsSchema = z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] })
export const OptionalSideParamsSchema = z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] })
export const PositionSideParamsSchema = z
  .enum(['BOTH', 'LONG', 'SHORT'])
  .meta({ examples: ['BOTH'] })
export const SizeParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32(),
  )
  .meta({ examples: [100] })
export const SymbolParamsSchema = z.string().meta({ examples: ['BNBUSDT'] })
export const OptionalSymbolParamsSchema = z.string().meta({ examples: ['BNBUSDT'] })
export const OptionalAssetParamsSchema = z.string().meta({ examples: ['BNB'] })
export const LimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32(),
  )
  .meta({ examples: [5] })
export const Limit50ParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32(),
  )
  .meta({ examples: [50] })
export const ListenKeyParamsSchema = z
  .string()
  .meta({ examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'] })
export const FromIdParamsSchema = z.coerce.bigint().pipe(z.int64())
export const OffsetParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.int32(),
)
export const OrderIdParamsSchema = z.coerce.bigint().pipe(z.int64())
export const OrderListIdParamsSchema = z.coerce.bigint().pipe(z.int64())
export const OrigClientOrderIdParamsSchema = z.string()
export const ListClientOrderIdParamsSchema = z.string()
export const NewClientOrderIdParamsSchema = z.string()
export const StrategyIdParamsSchema = z.coerce.bigint().pipe(z.int64())
export const StrategyTypeParamsSchema = z.coerce.bigint().pipe(z.int64())
export const NewOrderRespTypeParamsSchema = z.enum(['ACK', 'RESULT', 'FULL'])
export const SelfTradePreventionModeParamsSchema = z
  .enum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'])
  .meta({ examples: ['EXPIRE_TAKER'] })
export const OcoNewOrderRespTypeParamsSchema = z.enum(['ACK', 'RESULT', 'FULL'])
export const StartTimeParamsSchema = z.coerce.bigint().pipe(z.int64())
export const EndTimeParamsSchema = z.coerce.bigint().pipe(z.int64())
export const StartTimeReqParamsSchema = z.coerce.bigint().pipe(z.int64())
export const EndTimeReqParamsSchema = z.coerce.bigint().pipe(z.int64())
export const CollateralCoinReqParamsSchema = z.string().meta({ examples: ['BNB'] })
export const CollateralCoinParamsSchema = z.string().meta({ examples: ['BNB'] })
export const CollateralAmountParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.float32(),
  )
  .meta({ examples: [50.5] })
export const LoanCoinReqParamsSchema = z.string().meta({ examples: ['BUSD'] })
export const LoanCoinParamsSchema = z.string().meta({ examples: ['BUSD'] })
export const LoanAmountParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.float32(),
  )
  .meta({ examples: [100.1] })
export const PriceParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  )
  .meta({ examples: [218] })
export const OptionalPriceParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  )
  .meta({ examples: [219] })
export const QuantityParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  )
  .meta({ examples: [1] })
export const OptionalQuantityParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  )
  .meta({ examples: [1] })
export const RecvWindowParamsSchema = z.coerce
  .bigint()
  .pipe(z.int64())
  .meta({ examples: [5000] })
export const TimestampParamsSchema = z.coerce.bigint().pipe(z.int64())
export const TimeInForceParamsSchema = z.enum(['GTC', 'IOC', 'FOK']).meta({ examples: ['GTC'] })
export const TypeParamsSchema = z.coerce.bigint().pipe(z.int64())
export const OrderTypeParamsSchema = z
  .enum([
    'LIMIT',
    'MARKET',
    'STOP_LOSS',
    'STOP_LOSS_LIMIT',
    'TAKE_PROFIT',
    'TAKE_PROFIT_LIMIT',
    'LIMIT_MAKER',
  ])
  .meta({ examples: ['LIMIT'] })
export const UnivTransferTypeParamsSchema = z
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
  .meta({ examples: ['MAIN_C2C'] })
export const SignatureParamsSchema = z.string()
export const StopPriceParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  )
  .meta({ examples: [221.01] })
export const IsIsolatedMarginParamsSchema = z.enum(['TRUE', 'FALSE'])
export const TransFromParamsSchema = z
  .enum(['SPOT', 'ISOLATED_MARGIN'])
  .meta({ examples: ['SPOT'] })
export const OptionalTransFromParamsSchema = z
  .enum(['SPOT', 'ISOLATED_MARGIN'])
  .meta({ examples: ['SPOT'] })
export const TransToParamsSchema = z
  .enum(['SPOT', 'ISOLATED_MARGIN'])
  .meta({ examples: ['ISOLATED_MARGIN'] })
export const OptionalTransToParamsSchema = z
  .enum(['SPOT', 'ISOLATED_MARGIN'])
  .meta({ examples: ['ISOLATED_MARGIN'] })
export const SymbolsParamsSchema = z.string().meta({ examples: ['BTCUSDT,BNBUSDT,ADAUSDT'] })
export const ArraySymbolsParamsSchema = z.string().meta({ examples: ['["BTCUSDT","BNBBTC"]'] })
export const TickerTypeParamsSchema = z.enum(['FULL', 'MINI']).meta({ examples: ['FULL'] })
export const PermissionsParamsSchema = z
  .string()
  .meta({ examples: ["'SPOT' or ['MARGIN','LEVERAGED']"] })
export const TransactionTypeParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.int32().min(0).max(1),
)
export const BeginTimeParamsSchema = z.coerce
  .bigint()
  .pipe(z.int64())
  .meta({ examples: [1626144956000] })
export const PageParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32(),
  )
  .meta({ examples: [1] })
export const RowsParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32(),
  )
  .meta({ examples: [300] })
export const QuoteOrderQtyParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const IcebergQtyParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const FlexibleProductStatusParamsSchema = z.enum(['ALL', 'SUBSCRIBABLE', 'UNSUBSCRIBABLE'])
export const OptionalFlexibleProductStatusParamsSchema = z.enum([
  'ALL',
  'SUBSCRIBABLE',
  'UNSUBSCRIBABLE',
])
export const OptionalFixedAndActivityProductStatusParamsSchema = z.enum([
  'ALL',
  'SUBSCRIBABLE',
  'UNSUBSCRIBABLE',
])
export const FeaturedParamsSchema = z.enum(['ALL', 'TRUE'])
export const FlexibleProductIdParamsSchema = z.string()
export const FixedAndActivityProjectIdParamsSchema = z.string()
export const FlexibleProductTypeParamsSchema = z.enum(['FAST', 'NORMAL'])
export const FixedAndActivityProductTypeParamsSchema = z.enum(['ACTIVITY', 'CUSTOMIZED_FIXED'])
export const SortByParamsSchema = z.enum(['START_TIME', 'LOT_SIZE', 'INTEREST_RATE', 'DURATION'])
export const IsSortAscParamsSchema = z.stringbool()
export const ProjectIdParamsSchema = z.string()
export const LotParamsSchema = z.string()
export const NeedBtcValuationParamsSchema = z.enum(['true', 'false'])
export const LendingTypeParamsSchema = z.enum(['DAILY', 'ACTIVITY', 'CUSTOMIZED_FIXED'])
export const OptionalPositionIdParamsSchema = z.string()
export const PositionIdParamsSchema = z.string()
export const PositionStatusParamsSchema = z.enum(['HOLDING', 'REDEEMED'])
export const UserNameParamsSchema = z.string()
export const AlgoParamsSchema = z.string()
export const PageIndexParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.int32(),
)
export const SortParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.int32(),
)
export const SortColumnParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.int32(),
)
export const WorkerStatusParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.int32(),
)
export const StartDateParamsSchema = z.string()
export const EndDateParamsSchema = z.string()
export const PageSizeParamsSchema = z.string()
export const SmallPageSizeParamsSchema = z.string()
export const ConfigIdParamsSchema = z.string()
export const ToPoolUserParamsSchema = z.string()
export const HashRateParamsSchema = z.string()
export const WorkerNameParamsSchema = z.string()
export const BlvtTokenNameParamsSchema = z.string()
export const OptionalBlvtTokenNameParamsSchema = z.string()
export const PoolIdParamsSchema = z.coerce.bigint().pipe(z.int64())
export const OptionalPoolIdParamsSchema = z.coerce.bigint().pipe(z.int64())
export const QuoteAssetParamsSchema = z.string().meta({ examples: ['USDT'] })
export const BaseAssetParamsSchema = z.string().meta({ examples: ['BUSD'] })
export const QuoteQtyParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const SubAccountEmailParamsSchema = z.string()
export const OptionalSubAccountEmailParamsSchema = z.string()
export const OptionalSubAccountFromEmailParamsSchema = z.string()
export const OptionalSubAccountToEmailParamsSchema = z.string()
export const SubAccountFromEmailParamsSchema = z.string()
export const SubAccountToEmailParamsSchema = z.string()
export const FromSymbolParamsSchema = z.string().meta({ examples: ['BNBUSDT'] })
export const ToSymbolParamsSchema = z.string().meta({ examples: ['BNBUSDT'] })
export const IsolatedSymbolParamsSchema = z.string()
export const ArchivedParamsSchema = z.string()
export const SideEffectTypeParamsSchema = z.enum(['NO_SIDE_EFFECT', 'MARGIN_BUY', 'AUTO_REPAY'])
export const IntervalParamsSchema = z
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
  .meta({ examples: ['"1m"'] })
export const CrossMarginAccountTransferTypeParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.int32().min(1).max(2),
)
export const LimitClientOrderIdParamsSchema = z.string()
export const LimitStrategyIdParamsSchema = z.coerce.bigint().pipe(z.int64())
export const LimitStrategyTypeParamsSchema = z.coerce.bigint().pipe(z.int64())
export const LimitIcebergQtyParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const StopClientOrderIdParamsSchema = z.string()
export const StopStrategyIdParamsSchema = z.coerce.bigint().pipe(z.int64())
export const StopStrategyTypeParamsSchema = z.coerce.bigint().pipe(z.int64())
export const OcoStopPriceParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  )
  .meta({ examples: [220] })
export const StopLimitPriceParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const StopIcebergQtyParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const StopLimitTimeInForceParamsSchema = z.enum(['GTC', 'FOK', 'IOC'])
export const SubAccountApiKeyParamsSchema = z.string()
export const IpRestrictParamsSchema = z.stringbool()
export const ThirdPartyParamsSchema = z.stringbool()
export const ThirdPartyNameParamsSchema = z.string()
export const IpAddressParamsSchema = z.string()
export const OptionalIpAddressParamsSchema = z.string()
export const VipLevelParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32(),
  )
  .meta({ examples: [1] })
export const ClientTranIdParamsSchema = z.string()
export const OptionalTrailingDeltaParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const ProductIdParamsSchema = z.string()
export const OptionalIsIsolatedParamsSchema = z.string()
export const EmailParamsSchema = z.string()
export const PreventedMatchIdParamsSchema = z.coerce
  .bigint()
  .pipe(z.int64())
  .meta({ examples: [1] })
export const CancelRestrictionsParamsSchema = z
  .enum(['ONLY_NEW', 'ONLY_PARTIALLY_FILLED'])
  .meta({ examples: ['ONLY_NEW'] })
export const NetworkParamsSchema = z.string().meta({ examples: ['BTC'] })
export const TargetAssetParamsSchema = z.string().meta({ examples: ['BTC'] })
export const AutoRepayParamsSchema = z.stringbool().meta({ examples: [true] })
export const AutoCompoundPlanParamsSchema = z.enum(['NONE', 'STANDARD', 'ADVANCE'])
export const WorkingTypeParamsSchema = z.enum(['LIMIT', 'LIMIT_MAKER'])
export const WorkingSideParamsSchema = z.enum(['BUY', 'SELL'])
export const WorkingClientOrderIdParamsSchema = z.string()
export const WorkingPriceParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const WorkingQuantityParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const WorkingIcebergQtyParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const WorkingTimeInForceParamsSchema = z.enum(['GTC', 'IOC', 'FOK'])
export const PendingTypeParamsSchema = z.enum([
  'LIMIT',
  'MARKET',
  'STOP_LOSS',
  'STOP_LOSS_LIMIT',
  'TAKE_PROFIT',
  'TAKE_PROFIT_LIMIT',
  'LIMIT_MAKER',
])
export const PendingSideParamsSchema = z.enum(['BUY', 'SELL'])
export const PendingClientOrderIdParamsSchema = z.string()
export const PendingPriceParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const PendingStopPriceParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const PendingTrailingDeltaParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const PendingQuantityParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const PendingIcebergQtyParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const PendingTimeInForceParamsSchema = z.enum(['GTC', 'IOC', 'FOK'])
export const PendingAboveTypeParamsSchema = z.enum(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT'])
export const PendingAboveClientOrderIdParamsSchema = z.string()
export const PendingAbovePriceParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const PendingAboveStopPriceParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const PendingAboveTrailingDeltaParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const PendingAboveIcebergQtyParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const PendingAboveTimeInForceParamsSchema = z.enum(['GTC', 'IOC', 'FOK'])
export const PendingBelowTypeParamsSchema = z.enum(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT'])
export const PendingBelowClientOrderIdParamsSchema = z.string()
export const PendingBelowPriceParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const PendingBelowStopPriceParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const PendingBelowTrailingDeltaParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const PendingBelowIcebergQtyParamsSchema = z.preprocess(
  (val) =>
    typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
      ? Number(val)
      : val,
  z.number(),
)
export const PendingBelowTimeInForceParamsSchema = z.enum(['GTC', 'IOC', 'FOK'])

export const ApiKeyAuthSecurityScheme = {
  name: 'X-MBX-APIKEY',
  in: 'header',
  description: 'Binance Public API Key',
  type: 'apiKey',
}

export const getApiV3PingHandler = defineHandler({ response: z.object({}) })

export const getApiV3TimeHandler = defineHandler({
  response: z.object({
    serverTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1499827319559] }),
  }),
})

export const getApiV3ExchangeInfoHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    timezone: z.string().meta({ examples: ['UTC'] }),
    serverTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1592882214236] }),
    rateLimits: z.array(
      z.object({
        rateLimitType: z.string().meta({ examples: ['REQUEST_WEIGHT'] }),
        interval: z.string().meta({ examples: ['MINUTE'] }),
        intervalNum: z.int32().meta({ examples: [1] }),
        limit: z.int32().meta({ examples: [1200] }),
      }),
    ),
    exchangeFilters: z.array(z.object({})),
    symbols: z.array(
      z.object({
        symbol: z.string().meta({ examples: ['ETHBTC'] }),
        status: z.string().meta({ examples: ['TRADING'] }),
        baseAsset: z.string().meta({ examples: ['ETH'] }),
        baseAssetPrecision: z.int32().meta({ examples: [8] }),
        quoteAsset: z.string().meta({ examples: ['BTC'] }),
        quoteAssetPrecision: z.int32().meta({ examples: [8] }),
        baseCommissionPrecision: z.int32().meta({ examples: [8] }),
        quoteCommissionPrecision: z.int32().meta({ examples: [8] }),
        orderTypes: z.array(z.string().meta({ examples: ['LIMIT'] })),
        icebergAllowed: z.boolean().meta({ examples: [true] }),
        ocoAllowed: z.boolean().meta({ examples: [true] }),
        otoAllowed: z.boolean().meta({ examples: [false] }),
        quoteOrderQtyMarketAllowed: z.boolean().meta({ examples: [true] }),
        allowTrailingStop: z.boolean().meta({ examples: [false] }),
        cancelReplaceAllowed: z.boolean().meta({ examples: [true] }),
        isSpotTradingAllowed: z.boolean().meta({ examples: [true] }),
        isMarginTradingAllowed: z.boolean().meta({ examples: [true] }),
        filters: z.array(
          z.object({
            filterType: z.string().meta({ examples: ['PRICE_FILTER'] }),
            minPrice: z.string().meta({ examples: ['0.00000100'] }),
            maxPrice: z.string().meta({ examples: ['100000.00000000'] }),
            tickSize: z.string().meta({ examples: ['0.00000100'] }),
          }),
        ),
        permissions: z.array(z.string().meta({ examples: ['SPOT'] })),
        permissionSets: z.array(z.array(z.string().meta({ examples: [['SPOT', 'MARGIN']] }))),
        defaultSelfTradePreventionMode: z.string().meta({ examples: ['NONE'] }),
        allowedSelfTradePreventionModes: z.array(z.string().meta({ examples: ['NONE'] })),
      }),
    ),
  }),
})

export const getApiV3DepthHandler = defineHandler({
  query: z.object({
    symbol: z.string().meta({ examples: ['BNBUSDT'] }),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().max(5000),
      )
      .default(100)
      .meta({ examples: [100] })
      .exactOptional(),
  }),
  response: z.object({
    lastUpdateId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
    bids: z.array(z.array(z.string())),
    asks: z.array(z.array(z.string())),
  }),
})

export const getApiV3TradesHandler = defineHandler({
  query: z.object({
    symbol: z.string().meta({ examples: ['BNBUSDT'] }),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [5] })
      .exactOptional(),
  }),
  response: z.array(TradeSchema),
})

export const getApiV3HistoricalTradesHandler = defineHandler({
  query: z.object({
    symbol: z.string().meta({ examples: ['BNBUSDT'] }),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [5] })
      .exactOptional(),
    fromId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  response: z.array(TradeSchema),
})

export const getApiV3AggTradesHandler = defineHandler({
  query: z.object({
    symbol: z.string().meta({ examples: ['BNBUSDT'] }),
    fromId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [5] })
      .exactOptional(),
  }),
  response: z.array(AggTradeSchema),
})

export const getApiV3KlinesHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [5] })
      .exactOptional(),
  }),
  response: z.array(
    z
      .array(
        z.xor([
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          z.string(),
        ]),
      )
      .meta({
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
})

export const getApiV3UiKlinesHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [5] })
      .exactOptional(),
  }),
  response: z.array(
    z
      .array(
        z.xor([
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          z.string(),
        ]),
      )
      .meta({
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
})

export const getApiV3AvgPriceHandler = defineHandler({
  query: z.object({ symbol: z.string().meta({ examples: ['BNBUSDT'] }) }),
  response: z.object({
    mins: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Average price interval (in minutes)', examples: [5] }),
    price: z.string().meta({ description: 'Average price', examples: ['9.35751834'] }),
    closeTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Last trade time', examples: [1694061154503] }),
  }),
})

export const getApiV3Ticker24hrHandler = defineHandler({
  query: z.object({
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
  response: z.xor([TickerSchema, TickerListSchema]),
})

export const getApiV3TickerTradingDayHandler = defineHandler({
  query: z.object({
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
  response: z.xor([DayTickerSchema, DayTickerListSchema]),
})

export const getApiV3TickerPriceHandler = defineHandler({
  query: z.object({
    symbol: z
      .string()
      .meta({ examples: ['BNBUSDT'] })
      .exactOptional(),
    symbols: z
      .string()
      .meta({ examples: ['["BTCUSDT","BNBBTC"]'] })
      .exactOptional(),
  }),
  response: z.xor([PriceTickerSchema, PriceTickerListSchema]),
})

export const getApiV3TickerBookTickerHandler = defineHandler({
  query: z.object({
    symbol: z
      .string()
      .meta({ examples: ['BNBUSDT'] })
      .exactOptional(),
    symbols: z
      .string()
      .meta({ examples: ['["BTCUSDT","BNBBTC"]'] })
      .exactOptional(),
  }),
  response: z.xor([BookTickerSchema, BookTickerListSchema]),
})

export const getApiV3TickerHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    symbol: z.string().meta({ examples: ['BNBBTC'] }),
    priceChange: z.string().meta({ examples: ['-8.00000000'] }),
    priceChangePercent: z.string().meta({ examples: ['-88.889'] }),
    weightedAvgPrice: z.string().meta({ examples: ['2.60427807'] }),
    openPrice: z.string().meta({ examples: ['9.00000000'] }),
    highPrice: z.string().meta({ examples: ['9.00000000'] }),
    lowPrice: z.string().meta({ examples: ['1.00000000'] }),
    lastPrice: z.string().meta({ examples: ['1.00000000'] }),
    volume: z.string().meta({ examples: ['187.00000000'] }),
    quoteVolume: z.string().meta({ examples: ['487.00000000'] }),
    openTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1641859200000] }),
    closeTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1642031999999] }),
    firstId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [0] }),
    lastId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [60] }),
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [61] }),
  }),
})

export const postApiV3OrderTestHandler = defineHandler({
  query: z.object({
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
  response: z.object({}),
})

export const getApiV3OrderHandler = defineHandler({
  query: z.object({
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
  response: OrderDetailsSchema,
})

export const postApiV3OrderHandler = defineHandler({
  query: z.object({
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
  response: z.xor([OrderResponseAckSchema, OrderResponseResultSchema, OrderResponseFullSchema]),
})

export const deleteApiV3OrderHandler = defineHandler({
  query: z.object({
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
  response: OrderSchema,
})

export const postApiV3OrderCancelReplaceHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    cancelResult: z.string().meta({ examples: ['SUCCESS'] }),
    newOrderResult: z.string().meta({ examples: ['SUCCESS'] }),
    cancelResponse: z.object({
      symbol: z.string().meta({ examples: ['BTCUSDT'] }),
      origClientOrderId: z.string().meta({ examples: ['DnLo3vTAQcjha43lAZhZ0y'] }),
      orderId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [9] }),
      orderListId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [-1] }),
      clientOrderId: z.string().meta({ examples: ['osxN3JXAtJvKvCqGeMWMVR'] }),
      price: z.string().meta({ examples: ['0.01000000'] }),
      origQty: z.string().meta({ examples: ['0.000100'] }),
      executedQty: z.string().meta({ examples: ['0.00000000'] }),
      cummulativeQuoteQty: z.string().meta({ examples: ['0.00000000'] }),
      status: z.string().meta({ examples: ['CANCELED'] }),
      timeInForce: z.string().meta({ examples: ['GTC'] }),
      type: z.string().meta({ examples: ['LIMIT'] }),
      side: z.string().meta({ examples: ['SELL'] }),
      selfTradePreventionMode: z.string().meta({ examples: ['NONE'] }),
      transactTime: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [1507725176595] })
        .exactOptional(),
    }),
    newOrderResponse: z.object({
      symbol: z.string().meta({ examples: ['BTCUSDT'] }),
      orderId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [10] }),
      orderListId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [-1] }),
      clientOrderId: z.string().meta({ examples: ['wOceeeOzNORyLiQfw7jd8S'] }),
      transactTime: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [1652928801803] }),
      price: z.string().meta({ examples: ['0.02000000'] }),
      origQty: z.string().meta({ examples: ['0.040000'] }),
      executedQty: z.string().meta({ examples: ['0.00000000'] }),
      cummulativeQuoteQty: z.string().meta({ examples: ['0.00000000'] }),
      status: z.string().meta({ examples: ['NEW'] }),
      timeInForce: z.string().meta({ examples: ['GTC'] }),
      type: z.string().meta({ examples: ['LIMIT'] }),
      side: z.string().meta({ examples: ['BUY'] }),
      workingTime: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [1669277163808] }),
      fills: z.array(z.string()).max(0),
      selfTradePreventionMode: z.string().meta({ examples: ['NONE'] }),
    }),
  }),
})

export const getApiV3OpenOrdersHandler = defineHandler({
  query: z.object({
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
  response: z.array(OrderDetailsSchema),
})

export const deleteApiV3OpenOrdersHandler = defineHandler({
  query: z.object({
    symbol: z.string().meta({ examples: ['BNBUSDT'] }),
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.array(z.union([OrderSchema, OcoOrderSchema])),
})

export const getApiV3AllOrdersHandler = defineHandler({
  query: z.object({
    symbol: z.string().meta({ examples: ['BNBUSDT'] }),
    orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.array(OrderDetailsSchema),
})

export const postApiV3OrderListOcoHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    orderListId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1] }),
    contingencyType: z.string().meta({ examples: ['OCO'] }),
    listStatusType: z.string().meta({ examples: ['EXEC_STARTED'] }),
    listOrderStatus: z.string().meta({ examples: ['EXECUTING'] }),
    listClientOrderId: z.string().meta({ examples: ['lH1YDkuQKWiXVXHPSKYEIp'] }),
    transactionTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1710485608839] }),
    symbol: z.string().meta({ examples: ['LTCBTC'] }),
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
              { symbol: 'LTCBTC', orderId: 10, clientOrderId: '44nZvqpemY7sVYgPYbvPih' },
              { symbol: 'LTCBTC', orderId: 11, clientOrderId: 'NuMp0nVYnciDiFmVqfpBqK' },
            ],
          ],
        }),
    ),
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
          workingTime: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          selfTradePreventionMode: z.string(),
        }),
      )
      .meta({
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
  }),
})

export const postApiV3OrderListOtoHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    orderListId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [0] }),
    contingencyType: z.string().meta({ examples: ['OTO'] }),
    listStatusType: z.string().meta({ examples: ['EXEC_STARTED'] }),
    listOrderStatus: z.string().meta({ examples: ['EXECUTING'] }),
    listClientOrderId: z.string().meta({ examples: ['yl2ERtcar1o25zcWtqVBTC'] }),
    transactionTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1712289389158] }),
    symbol: z.string().meta({ examples: ['LTCBTC'] }),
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
              { symbol: 'LTCBTC', orderId: 4, clientOrderId: 'Bq17mn9fP6vyCn75Jw1xya' },
              { symbol: 'LTCBTC', orderId: 5, clientOrderId: 'arLFo0zGJVDE69cvGBaU0d' },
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
          workingTime: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          selfTradePreventionMode: z.string(),
        })
        .meta({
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
  }),
})

export const postApiV3OrderListOtocoHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    orderListId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1] }),
    contingencyType: z.string().meta({ examples: ['OTOCO'] }),
    listStatusType: z.string().meta({ examples: ['EXEC_STARTED'] }),
    listOrderStatus: z.string().meta({ examples: ['EXECUTING'] }),
    listClientOrderId: z.string().meta({ examples: ['RumwQpBaDctlUu5jyG5rs0'] }),
    transactionTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1712291372842] }),
    symbol: z.string().meta({ examples: ['LTCBTC'] }),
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
              { symbol: 'LTCBTC', orderId: 6, clientOrderId: 'fM9Y4m23IFJVCQmIrlUmMK' },
              { symbol: 'LTCBTC', orderId: 7, clientOrderId: '6pcQbFIzTXGZQ1e2MkGDq4' },
              { symbol: 'LTCBTC', orderId: 8, clientOrderId: 'r4JMv9cwAYYUwwBZfbussx' },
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
          workingTime: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          selfTradePreventionMode: z.string(),
        })
        .meta({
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
  }),
})

export const getApiV3OrderListHandler = defineHandler({
  query: z.object({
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
  response: z.object({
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
              { symbol: 'LTCBTC', orderId: 4, clientOrderId: 'qD1gy3kc3Gx0rihm9Y3xwS' },
              { symbol: 'LTCBTC', orderId: 5, clientOrderId: 'ARzZ9I00CPM8i3NhmU9Ega' },
            ],
          ],
        }),
    ),
  }),
})

export const deleteApiV3OrderListHandler = defineHandler({
  query: z.object({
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
  response: OcoOrderSchema,
})

export const getApiV3AllOrderListHandler = defineHandler({
  query: z.object({
    fromId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.array(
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
                { symbol: 'LTCBTC', orderId: 4, clientOrderId: 'oD7aesZqjEGlZrbtRpy5zB' },
                { symbol: 'LTCBTC', orderId: 5, clientOrderId: 'Jr1h6xirOxgeJOUuYQS7V3' },
              ],
            ],
          }),
      ),
    }),
  ),
})

export const getApiV3OpenOrderListHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.array(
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
                { symbol: 'LTCBTC', orderId: 4, clientOrderId: 'r3EH2N76dHfLoSZWIUw1bT' },
                { symbol: 'LTCBTC', orderId: 5, clientOrderId: 'Cv1SnyPD3qhqpbjpYEHbd2' },
              ],
            ],
          }),
      ),
    }),
  ),
})

export const postApiV3SorOrderHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    symbol: z.string().meta({ examples: ['BTCUSDT'] }),
    orderId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [2] }),
    orderListId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [-1] }),
    clientOrderId: z.string().meta({ examples: ['sBI1KM6nNtOfj5tccZSKly'] }),
    transactTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1689149087774] }),
    price: z.string().meta({ examples: ['31000.00000000'] }),
    origQty: z.string().meta({ examples: ['0.50000000'] }),
    executedQty: z.string().meta({ examples: ['0.50000000'] }),
    cummulativeQuoteQty: z.string().meta({ examples: ['14000.00000000'] }),
    status: z.string().meta({ examples: ['FILLED'] }),
    timeInForce: z.string().meta({ examples: ['GTC'] }),
    type: z.string().meta({ examples: ['LIMIT'] }),
    side: z.string().meta({ examples: ['BUY'] }),
    workingTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1689149087774] }),
    fills: z.array(
      z.object({
        matchType: z.string().meta({ examples: ['ONE_PARTY_TRADE_REPORT'] }),
        price: z.string().meta({ examples: ['28000.00000000'] }),
        qty: z.string().meta({ examples: ['0.50000000'] }),
        commission: z.string().meta({ examples: ['0.00000000'] }),
        commissionAsset: z.string().meta({ examples: ['BTC'] }),
        tradeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [-1] }),
        allocId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [0] }),
      }),
    ),
    workingFloor: z.string().meta({ examples: ['SOR'] }),
    selfTradePreventionMode: z.string().meta({ examples: ['NONE'] }),
    usedSor: z.boolean().meta({ examples: [true] }),
  }),
})

export const postApiV3SorOrderTestHandler = defineHandler({
  query: z.object({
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
  response: z.object({}),
})

export const getApiV3AccountHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: AccountSchema,
})

export const getApiV3MyTradesHandler = defineHandler({
  query: z.object({
    symbol: z.string().meta({ examples: ['BNBUSDT'] }),
    orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    fromId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.array(MyTradeSchema),
})

export const getApiV3RateLimitOrderHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z
    .array(
      z.object({
        rateLimitType: z.string(),
        interval: z.string(),
        intervalNum: z.int32(),
        limit: z.int32(),
        count: z.int32().exactOptional(),
      }),
    )
    .meta({
      examples: [
        [
          { rateLimitType: 'ORDERS', interval: 'SECOND', intervalNum: 10, limit: 10000, count: 0 },
          { rateLimitType: 'ORDERS', interval: 'DAY', intervalNum: 1, limit: 20000, count: 0 },
        ],
      ],
    }),
})

export const getApiV3MyPreventedMatchesHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.array(
    z.object({
      symbol: z.string().meta({ examples: ['BTCUSDT'] }),
      preventedMatchId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [1] }),
      takerOrderId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [5] }),
      makerOrderId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [3] }),
      tradeGroupId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [1] }),
      selfTradePreventionMode: z.string().meta({ examples: ['EXPIRE_MAKER'] }),
      price: z.string().meta({ examples: ['1.100000'] }),
      makerPreventedQuantity: z.string().meta({ examples: ['1.300000'] }),
      transactTime: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [1669101687094] }),
    }),
  ),
})

export const getApiV3MyAllocationsHandler = defineHandler({
  query: z.object({
    symbol: z.string().meta({ examples: ['BNBUSDT'] }),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    fromAllocationId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.array(
    z.object({
      symbol: z.string().meta({ examples: ['BTCUSDT'] }),
      allocationId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [0] }),
      allocationType: z.string().meta({ examples: ['SOR'] }),
      orderId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [1] }),
      orderListId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [-1] }),
      price: z.string().meta({ examples: ['1.00000000'] }),
      qty: z.string().meta({ examples: ['5.00000000'] }),
      quoteQty: z.string().meta({ examples: ['5.00000000'] }),
      commission: z.string().meta({ examples: ['0.00000000'] }),
      commissionAsset: z.string().meta({ examples: ['BTC'] }),
      time: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [1687506878118] }),
      isBuyer: z.boolean().meta({ examples: [true] }),
      isMaker: z.boolean().meta({ examples: [false] }),
      isAllocator: z.boolean().meta({ examples: [false] }),
    }),
  ),
})

export const getApiV3AccountCommissionHandler = defineHandler({
  query: z.object({
    symbol: z.string().meta({ examples: ['BNBUSDT'] }),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
    symbol: z.string().meta({ examples: ['BTCUSDT'] }),
    standardCommission: z
      .object({
        maker: z.string().meta({ examples: ['0.00000010'] }),
        taker: z.string().meta({ examples: ['0.00000020'] }),
        buyer: z.string().meta({ examples: ['0.00000030'] }),
        seller: z.string().meta({ examples: ['0.00000040'] }),
      })
      .meta({ description: 'Standard commission rates on trades from the order.' }),
    taxCommission: z
      .object({
        maker: z.string().meta({ examples: ['0.00000112'] }),
        taker: z.string().meta({ examples: ['0.00000114'] }),
        buyer: z.string().meta({ examples: ['0.00000118'] }),
        seller: z.string().meta({ examples: ['0.00000116'] }),
      })
      .meta({ description: 'Tax commission rates for trades from the order.' }),
    discount: z
      .object({
        enabledForAccount: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        enabledForSymbol: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        discountAsset: z
          .string()
          .meta({ examples: ['BNB'] })
          .exactOptional(),
        discount: z
          .string()
          .meta({
            description:
              'Standard commission is reduced by this rate when paying commission in BNB.',
            examples: ['0.25000000'],
          })
          .exactOptional(),
      })
      .meta({ description: 'Discount commission when paying in BNB.' }),
  }),
})

export const putApiV3UserDataStreamHandler = defineHandler({
  query: z.object({
    listenKey: z
      .string()
      .meta({ examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'] })
      .exactOptional(),
  }),
  response: z.object({}),
})

export const postApiV3UserDataStreamHandler = defineHandler({
  response: z.object({
    listenKey: z
      .string()
      .meta({ examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'] }),
  }),
})

export const deleteApiV3UserDataStreamHandler = defineHandler({
  query: z.object({
    listenKey: z
      .string()
      .meta({ examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'] })
      .exactOptional(),
  }),
  response: z.object({}),
})

export const getSapiV1MarginBorrowRepayHandler = defineHandler({
  query: z.object({
    asset: z.string().meta({ examples: ['BTC'] }),
    isolatedSymbol: z.string().exactOptional(),
    txId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    current: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z
    .object({
      rows: z.array(
        z.object({
          isolatedSymbol: z
            .string()
            .meta({ description: 'Isolated symbol, will not be returned for crossed margin' })
            .exactOptional(),
          amount: z.string().meta({ description: 'Total amount borrowed/repaid' }).exactOptional(),
          asset: z.string(),
          interest: z.string().meta({ description: 'Interest repaid' }).exactOptional(),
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
})

export const postSapiV1MarginBorrowRepayHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    tranId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [100000001] }),
  }),
})

export const getSapiV1MarginTransferHandler = defineHandler({
  query: z.object({
    asset: z
      .string()
      .meta({ examples: ['BNB'] })
      .exactOptional(),
    type: z.enum(['ROLL_IN', 'ROLL_OUT']).exactOptional(),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    current: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z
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
})

export const getSapiV1MarginAllAssetsHandler = defineHandler({
  query: z.object({ asset: z.string().meta({ examples: ['BTC'] }) }),
  response: z.array(
    z.object({
      assetFullName: z.string().meta({ examples: ['Binance coin'] }),
      assetName: z.string().meta({ examples: ['BNB'] }),
      isBorrowable: z.boolean(),
      isMortgageable: z.boolean(),
      userMinBorrow: z.string().meta({ examples: ['0.00000000'] }),
      userMinRepay: z.string().meta({ examples: ['0.00000000'] }),
    }),
  ),
})

export const getSapiV1MarginAllPairsHandler = defineHandler({
  query: z.object({ symbol: z.string().meta({ examples: ['BNBUSDT'] }) }),
  response: z.array(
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
})

export const getSapiV1MarginPriceIndexHandler = defineHandler({
  query: z.object({ symbol: z.string().meta({ examples: ['BNBUSDT'] }) }),
  response: z.object({
    calcTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1562046418000] }),
    price: z.string().meta({ examples: ['0.00333930'] }),
    symbol: z.string().meta({ examples: ['BNBBTC'] }),
  }),
})

export const getSapiV1MarginOrderHandler = defineHandler({
  query: z.object({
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
  response: MarginOrderDetailSchema,
})

export const postSapiV1MarginOrderHandler = defineHandler({
  query: z.object({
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
  response: z.xor([
    MarginOrderResponseAckSchema,
    MarginOrderResponseResultSchema,
    MarginOrderResponseFullSchema,
  ]),
})

export const deleteSapiV1MarginOrderHandler = defineHandler({
  query: z.object({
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
  response: MarginOrderSchema,
})

export const getSapiV1MarginInterestHistoryHandler = defineHandler({
  query: z.object({
    asset: z
      .string()
      .meta({ examples: ['BNB'] })
      .exactOptional(),
    isolatedSymbol: z.string().exactOptional(),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    current: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const getSapiV1MarginForceLiquidationRecHandler = defineHandler({
  query: z.object({
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    isolatedSymbol: z.string().exactOptional(),
    current: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z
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
})

export const getSapiV1MarginAccountHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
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
})

export const getSapiV1MarginOpenOrdersHandler = defineHandler({
  query: z.object({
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
  response: z.array(MarginOrderDetailSchema),
})

export const deleteSapiV1MarginOpenOrdersHandler = defineHandler({
  query: z.object({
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
  response: z.array(z.union([CanceledMarginOrderDetailSchema, MarginOcoOrderSchema])),
})

export const getSapiV1MarginAllOrdersHandler = defineHandler({
  query: z.object({
    symbol: z.string().meta({ examples: ['BNBUSDT'] }),
    isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
    orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.array(MarginOrderDetailSchema),
})

export const postSapiV1MarginOrderOcoHandler = defineHandler({
  query: z.object({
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
  response: z.object({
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
      .meta({ description: 'will not return if no margin trade happens', examples: ['5'] }),
    marginBuyBorrowAsset: z
      .string()
      .meta({ description: 'will not return if no margin trade happens', examples: ['BTC'] }),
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
})

export const getSapiV1MarginOrderListHandler = defineHandler({
  query: z.object({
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
  response: z.object({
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
              { symbol: 'LTCBTC', orderId: 4, clientOrderId: 'qD1gy3kc3Gx0rihm9Y3xwS' },
              { symbol: 'LTCBTC', orderId: 5, clientOrderId: 'ARzZ9I00CPM8i3NhmU9Ega' },
            ],
          ],
        }),
    ),
  }),
})

export const deleteSapiV1MarginOrderListHandler = defineHandler({
  query: z.object({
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
  response: MarginOcoOrderSchema,
})

export const getSapiV1MarginAllOrderListHandler = defineHandler({
  query: z.object({
    isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
    symbol: z.string().exactOptional(),
    fromId: z.string().exactOptional(),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.array(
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
                { symbol: 'LTCBTC', orderId: 4, clientOrderId: 'oD7aesZqjEGlZrbtRpy5zB' },
                { symbol: 'LTCBTC', orderId: 5, clientOrderId: 'Jr1h6xirOxgeJOUuYQS7V3' },
              ],
            ],
          }),
      ),
    }),
  ),
})

export const getSapiV1MarginOpenOrderListHandler = defineHandler({
  query: z.object({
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
  response: z.array(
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
                { symbol: 'LTCBTC', orderId: 4, clientOrderId: 'r3EH2N76dHfLoSZWIUw1bT' },
                { symbol: 'LTCBTC', orderId: 5, clientOrderId: 'Cv1SnyPD3qhqpbjpYEHbd2' },
              ],
            ],
          }),
      ),
    }),
  ),
})

export const getSapiV1MarginMyTradesHandler = defineHandler({
  query: z.object({
    symbol: z.string().meta({ examples: ['BNBUSDT'] }),
    isIsolated: z.enum(['TRUE', 'FALSE']).exactOptional(),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    fromId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.array(MarginTradeSchema),
})

export const getSapiV1MarginMaxBorrowableHandler = defineHandler({
  query: z.object({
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
  response: z.object({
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
})

export const getSapiV1MarginMaxTransferableHandler = defineHandler({
  query: z.object({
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
  response: z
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
})

export const getSapiV1MarginTradeCoeffHandler = defineHandler({
  query: z.object({
    email: z.string().meta({ examples: ['me@email.com'] }),
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z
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
})

export const getSapiV1MarginIsolatedAccountHandler = defineHandler({
  query: z.object({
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
  response: IsolatedMarginAccountInfoSchema,
})

export const postSapiV1MarginIsolatedAccountHandler = defineHandler({
  query: z.object({
    symbol: z.string().meta({ examples: ['BNBUSDT'] }),
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({ success: z.boolean(), symbol: z.string().meta({ examples: ['BTCUSDT'] }) }),
})

export const deleteSapiV1MarginIsolatedAccountHandler = defineHandler({
  query: z.object({
    symbol: z.string().meta({ examples: ['BNBUSDT'] }),
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({ success: z.boolean(), symbol: z.string().meta({ examples: ['BTCUSDT'] }) }),
})

export const getSapiV1MarginIsolatedAccountLimitHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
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
})

export const getSapiV1MarginIsolatedAllPairsHandler = defineHandler({
  query: z.object({
    symbol: z.string().meta({ examples: ['BNBUSDT'] }),
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.array(
    z.object({
      symbol: z.string().meta({ examples: ['BTCUSDT'] }),
      base: z.string().meta({ examples: ['BTC'] }),
      quote: z.string().meta({ examples: ['USDT'] }),
      isMarginTrade: z.boolean(),
      isBuyAllowed: z.boolean(),
      isSellAllowed: z.boolean(),
    }),
  ),
})

export const getSapiV1BnbBurnHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: BnbBurnStatusSchema,
})

export const postSapiV1BnbBurnHandler = defineHandler({
  query: z.object({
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
  response: BnbBurnStatusSchema,
})

export const getSapiV1MarginInterestRateHistoryHandler = defineHandler({
  query: z.object({
    asset: z.string().meta({ examples: ['BTC'] }),
    vipLevel: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.array(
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
})

export const getSapiV1MarginCrossMarginDataHandler = defineHandler({
  query: z.object({
    vipLevel: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.array(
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
})

export const getSapiV1MarginIsolatedMarginDataHandler = defineHandler({
  query: z.object({
    vipLevel: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.array(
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
})

export const getSapiV1MarginIsolatedMarginTierHandler = defineHandler({
  query: z.object({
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
  response: z.array(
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
})

export const getSapiV1MarginRateLimitOrderHandler = defineHandler({
  query: z.object({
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
  response: z.array(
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
})

export const getSapiV1MarginCrossMarginCollateralRatioHandler = defineHandler({
  response: z.array(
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
})

export const getSapiV1MarginExchangeSmallLiabilityHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.array(
    z.object({
      asset: z.string().meta({ examples: ['ETH'] }),
      interest: z.string().meta({ examples: ['0.00083334'] }),
      principal: z.string().meta({ examples: ['0.001'] }),
      liabilityAsset: z.string().meta({ examples: ['USDT'] }),
      liabilityQty: z.float32().meta({ examples: [0.3552] }),
    }),
  ),
})

export const getSapiV1MarginExchangeSmallLiabilityHistoryHandler = defineHandler({
  query: z.object({
    current: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const getSapiV1MarginNextHourlyInterestRateHandler = defineHandler({
  query: z.object({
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
  response: z.array(
    z.object({
      asset: z.string().meta({ examples: ['BTC'] }),
      nextHourlyInterestRate: z.string().meta({ examples: ['0.00000571'] }),
    }),
  ),
})

export const getSapiV1MarginCapitalFlowHandler = defineHandler({
  query: z.object({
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
  response: z.array(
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
})

export const getSapiV1MarginDelistScheduleHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.array(
    z.object({
      delistTime: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [1686161202000] })
        .exactOptional(),
      crossMarginAssets: z.array(z.string().meta({ examples: ['BTC'] })).exactOptional(),
      isolatedMarginSymbols: z.array(z.string().meta({ examples: ['BNBUSDT'] })).exactOptional(),
    }),
  ),
})

export const getSapiV1MarginAvailableInventoryHandler = defineHandler({
  query: z.object({
    type: z.enum(['MARGIN', 'ISOLATED']),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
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
})

export const postSapiV1MarginManualLiquidationHandler = defineHandler({
  query: z.object({
    type: z.enum(['MARGIN', 'ISOLATED']),
    symbol: z
      .string()
      .meta({ examples: ['BTCUSDT'] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.array(
    z.object({
      asset: z.string().meta({ examples: ['ETH'] }),
      interest: z.string().meta({ examples: ['0.00083334'] }),
      principal: z.string().meta({ examples: ['0.001'] }),
      liabilityAsset: z.string().meta({ examples: ['USDT'] }),
      liabilityQty: z.float32().meta({ examples: [0.3552] }),
    }),
  ),
})

export const postSapiV1MarginOrderOtoHandler = defineHandler({
  query: z.object({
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
  response: z.object({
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
              { symbol: 'BTCUSDT', orderId: 29896699, clientOrderId: 'y8RB6tQEMuHUXybqbtzTxk' },
              { symbol: 'BTCUSDT', orderId: 29896700, clientOrderId: 'dKQEdh5HhXb7Lpp85jz1dQ' },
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
})

export const postSapiV1MarginOrderOtocoHandler = defineHandler({
  query: z.object({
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
  response: z.object({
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
              { symbol: 'BNBUSDT', orderId: 28282534, clientOrderId: 'IfYDxvrZI4kiyqYpRH13iI' },
              { symbol: 'BNBUSDT', orderId: 28282535, clientOrderId: '0HCSsPRxVfW8BkTUy9z4np' },
              { symbol: 'BNBUSDT', orderId: 28282536, clientOrderId: 'dypsgdxWnLY75kwT930cbD' },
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
})

export const postSapiV1MarginMaxLeverageHandler = defineHandler({
  query: z.object({
    maxLeverage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({ success: z.boolean().meta({ examples: [true] }) }),
})

export const getSapiV1MarginLeverageBracketHandler = defineHandler({
  response: z.array(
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
})

export const getSapiV1SystemStatusHandler = defineHandler({
  response: z.object({
    status: z.int32().meta({ description: '0: normal, 1：system maintenance', examples: [0] }),
    msg: z.string().meta({ description: '"normal", "system_maintenance"', examples: ['normal'] }),
  }),
})

export const getSapiV1CapitalConfigGetallHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.array(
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
            .meta({ description: 'min number for balance confirmation.', examples: [1] }),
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
            .meta({ description: 'confirmation number for balance unlock.', examples: [0] }),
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
})

export const getSapiV1AccountSnapshotHandler = defineHandler({
  query: z.object({
    type: z.enum(['SPOT', 'MARGIN', 'FUTURES']),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.xor([SnapshotSpotSchema, SnapshotMarginSchema, SnapshotFuturesSchema]),
})

export const postSapiV1AccountDisableFastWithdrawSwitchHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({}),
})

export const postSapiV1AccountEnableFastWithdrawSwitchHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({}),
})

export const postSapiV1CapitalWithdrawApplyHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({ id: z.string().meta({ examples: ['7213fea8e94b4a5593d507237e5a555b'] }) }),
})

export const getSapiV1CapitalDepositHisrecHandler = defineHandler({
  query: z.object({
    coin: z
      .string()
      .meta({ examples: ['BNB'] })
      .exactOptional(),
    status: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.array(
    z.object({
      amount: z.string().meta({ examples: ['0.00999800'] }),
      coin: z.string().meta({ examples: ['PAXG'] }),
      network: z.string().meta({ examples: ['ETH'] }),
      status: z.int32().meta({ examples: [1] }),
      address: z.string().meta({ examples: ['0x788cabe9236ce061e5a892e1a59395a81fc8d62c'] }),
      addressTag: z.string().meta({ examples: [''] }),
      txId: z
        .string()
        .meta({ examples: ['0xaad4654a3234aa6118af9b4b335f5ae81c360b2394721c019b5d1e75328b09f3'] }),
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
})

export const getSapiV1CapitalWithdrawHistoryHandler = defineHandler({
  query: z.object({
    coin: z
      .string()
      .meta({ examples: ['BNB'] })
      .exactOptional(),
    withdrawOrderId: z.string().exactOptional(),
    status: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(6),
      )
      .exactOptional(),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.array(
    z.object({
      address: z.string().meta({ examples: ['0x94df8b352de7f46f64b01d3666bf6e936e44ce60'] }),
      amount: z.string().meta({ examples: ['8.91000000'] }),
      applyTime: z.string().meta({ examples: ['2019-10-12 11:12:02'] }),
      coin: z.string().meta({ examples: ['USDT'] }),
      id: z.string().meta({ examples: ['b6ae22b3aa844210a7041aee7589627c'] }),
      withdrawOrderId: z
        .string()
        .meta({
          description: "will not be returned if there's no withdrawOrderId for this withdraw.",
          examples: ['WITHDRAWtest123'],
        }),
      network: z.string().meta({ examples: ['ETH'] }),
      transferType: z
        .int32()
        .meta({ description: '1 for internal transfer, 0 for external transfer', examples: [0] }),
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
        .meta({ examples: ['0xb5ef8c13b968a406cc62a93a8bd80f9e9a906ef1b3fcf20a2e48573c17659268'] }),
    }),
  ),
})

export const getSapiV1CapitalDepositAddressHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    address: z.string().meta({ examples: ['1HPn8Rx2y6nNSfagQBKy27GB99Vbzg89wv'] }),
    coin: z.string().meta({ examples: ['BTC'] }),
    tag: z.string().meta({ examples: [''] }),
    url: z.string().meta({ examples: ['https://btc.com/1HPn8Rx2y6nNSfagQBKy27GB99Vbzg89wv'] }),
  }),
})

export const getSapiV1AccountStatusHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({ data: z.string().meta({ examples: ['Normal'] }) }),
})

export const getSapiV1AccountApiTradingStatusHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
    data: z.object({
      isLocked: z
        .boolean()
        .meta({ description: 'API trading function is locked or not', examples: [false] }),
      plannedRecoverTime: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description: 'If API trading function is locked, this is the planned recover time',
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
              i: z.string().meta({ description: 'Unfilled Ratio (UFR)', examples: ['UFR'] }),
              c: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Count of all orders', examples: [20] }),
              v: z.float32().meta({ description: 'Current UFR value', examples: [0.05] }),
              t: z.float32().meta({ description: 'Trigger UFR value', examples: [0.99] }),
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
})

export const getSapiV1AssetDribbletHandler = defineHandler({
  query: z.object({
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
  response: z.object({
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
})

export const postSapiV1AssetDustBtcHandler = defineHandler({
  query: z.object({
    accountType: z.enum(['SPOT', 'MARGIN']).exactOptional(),
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
    details: z.array(
      z.object({
        asset: z.string().meta({ examples: ['ADA'] }),
        assetFullName: z.string().meta({ examples: ['ADA'] }),
        amountFree: z.string().meta({ description: 'Convertible amount', examples: ['6.21'] }),
        toBTC: z.string().meta({ description: 'BTC amount', examples: ['0.00016848'] }),
        toBNB: z
          .string()
          .meta({
            description: 'BNB amount(Not deducted commission fee',
            examples: ['0.01777302'],
          }),
        toBNBOffExchange: z
          .string()
          .meta({ description: 'BNB amount(Deducted commission fee', examples: ['0.01741756'] }),
        exchange: z.string().meta({ description: 'Commission fee', examples: ['0.00035546'] }),
      }),
    ),
    totalTransferBtc: z.string().meta({ examples: ['0.00016848'] }),
    totalTransferBNB: z.string().meta({ examples: ['0.01777302'] }),
    dribbletPercentage: z.string().meta({ description: 'Commission fee', examples: ['0.02'] }),
  }),
})

export const postSapiV1AssetDustHandler = defineHandler({
  query: z.object({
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
  response: z.object({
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
})

export const getSapiV1AssetAssetDividendHandler = defineHandler({
  query: z.object({
    asset: z
      .string()
      .meta({ examples: ['BNB'] })
      .exactOptional(),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const getSapiV1AssetAssetDetailHandler = defineHandler({
  query: z.object({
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
  response: z.object({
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
        .meta({ description: "withdrawStatus status (false if ALL of networks' are false)" }),
      depositTip: z.string().meta({ examples: ['Delisted, Deposit Suspended'] }),
    }),
  }),
})

export const getSapiV1AssetTradeFeeHandler = defineHandler({
  query: z.object({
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
  response: z.array(
    z.object({
      symbol: z.string().meta({ examples: ['ADABNB'] }),
      makerCommission: z.string().meta({ examples: ['0.001'] }),
      takerCommission: z.string().meta({ examples: ['0.001'] }),
    }),
  ),
})

export const getSapiV1AssetTransferHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const postSapiV1AssetTransferHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    tranId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [13526853623] }),
  }),
})

export const postSapiV1AssetGetFundingAssetHandler = defineHandler({
  query: z.object({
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
  response: z.array(
    z.object({
      asset: z.string().meta({ examples: ['USDT'] }),
      free: z.string().meta({ examples: ['1'] }),
      locked: z.string().meta({ examples: ['0'] }),
      freeze: z.string().meta({ examples: ['0'] }),
      withdrawing: z.string().meta({ examples: ['0'] }),
      btcValuation: z.string().meta({ examples: ['0.00000091'] }),
    }),
  ),
})

export const postSapiV3AssetGetUserAssetHandler = defineHandler({
  query: z.object({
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
  response: z.array(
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
})

export const postSapiV1AssetConvertTransferHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    tranId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [118263407119] }),
    status: z.string().meta({ examples: ['S'] }),
  }),
})

export const getSapiV1AssetConvertTransferQueryByPageHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const getSapiV1AssetLedgerTransferCloudMiningQueryByPageHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const getSapiV1AccountApiRestrictionsHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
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
      .meta({ description: 'Authorizes this key to Vanilla options trading', examples: [false] }),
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
})

export const getSapiV1CapitalContractConvertibleCoinsHandler = defineHandler({
  response: z.object({
    convertEnabled: z.boolean(),
    coins: z.array(z.string().meta({ examples: ['USDC'] })),
    exchangeRates: z.object({
      USDC: z.string().meta({ examples: ['1'] }),
      TUSD: z.string().meta({ examples: ['1'] }),
      USDP: z.string().meta({ examples: ['1'] }),
    }),
  }),
})

export const postSapiV1CapitalContractConvertibleCoinsHandler = defineHandler({
  query: z.object({ coin: z.string(), enable: z.stringbool() }),
  response: z.object({}),
})

export const postSapiV1SubAccountVirtualSubAccountHandler = defineHandler({
  query: z.object({
    subAccountString: z.string(),
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
    email: z.string().meta({ examples: ['addsdd_virtual@aasaixwqnoemail.com'] }),
  }),
})

export const getSapiV1SubAccountListHandler = defineHandler({
  query: z.object({
    email: z.string().exactOptional(),
    isFreeze: z.enum(['true', 'false']).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const getSapiV1SubAccountSubTransferHistoryHandler = defineHandler({
  query: z.object({
    fromEmail: z.string().exactOptional(),
    toEmail: z.string().exactOptional(),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.array(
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
})

export const getSapiV1SubAccountFuturesInternalTransferHandler = defineHandler({
  query: z.object({
    email: z.string(),
    futuresType: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [2] }),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const postSapiV1SubAccountFuturesInternalTransferHandler = defineHandler({
  query: z.object({
    fromEmail: z.string(),
    toEmail: z.string(),
    futuresType: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
    success: z.boolean(),
    txnId: z.string().meta({ examples: ['2934662589'] }),
  }),
})

export const getSapiV3SubAccountAssetsHandler = defineHandler({
  query: z.object({
    email: z.string(),
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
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
})

export const getSapiV1SubAccountSpotSummaryHandler = defineHandler({
  query: z.object({
    email: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const getSapiV1CapitalDepositSubAddressHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    address: z.string().meta({ examples: ['TDunhSa7jkTNuKrusUTU1MUHtqXoBPKETV'] }),
    coin: z.string().meta({ examples: ['USDT'] }),
    tag: z.string().meta({ examples: [''] }),
    url: z
      .string()
      .meta({ examples: ['https://tronscan.org/#/address/TDunhSa7jkTNuKrusUTU1MUHtqXoBPKETV'] }),
  }),
})

export const getSapiV1CapitalDepositSubHisrecHandler = defineHandler({
  query: z.object({
    email: z.string(),
    coin: z
      .string()
      .meta({ examples: ['BNB'] })
      .exactOptional(),
    status: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.array(
    z.object({
      amount: z.string().meta({ examples: ['0.00999800'] }),
      coin: z.string().meta({ examples: ['PAXG'] }),
      network: z.string().meta({ examples: ['ETH'] }),
      status: z.int32().meta({ examples: [1] }),
      address: z.string().meta({ examples: ['0x788cabe9236ce061e5a892e1a59395a81fc8d62c'] }),
      addressTag: z.string().meta({ examples: [''] }),
      txId: z
        .string()
        .meta({ examples: ['0xaad4654a3234aa6118af9b4b335f5ae81c360b2394721c019b5d1e75328b09f3'] }),
      insertTime: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [1599621997000] }),
      transferType: z.int32().meta({ examples: [0] }),
      confirmTimes: z.string().meta({ examples: ['12/12'] }),
    }),
  ),
})

export const postSapiV1CapitalDepositCreditApplyHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    code: z.string().meta({ examples: ['000000'] }),
    message: z.string().meta({ examples: ['success'] }),
    data: z.boolean().meta({ examples: [true] }),
    success: z.boolean().meta({ examples: [true] }),
  }),
})

export const getSapiV1AssetWalletBalanceHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.array(
    z.object({
      activate: z.boolean().meta({ examples: [true] }),
      balance: z.string().meta({ examples: ['0'] }),
      walletName: z.string().meta({ examples: ['Spot'] }),
    }),
  ),
})

export const getSapiV1AssetCustodyTransferHistoryHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const getSapiV1CapitalDepositAddressListHandler = defineHandler({
  query: z.object({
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
  response: z.array(
    z.object({
      coin: z.string().meta({ examples: ['ETH'] }),
      address: z.string().meta({ examples: ['0xD316E95Fd9E8E237Cb11f8200Babbc5D8D177BA4'] }),
      isDefault: z.int32().meta({ examples: [1] }),
    }),
  ),
})

export const getSapiV1SpotDelistScheduleHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.array(
    z.object({
      delistTime: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [1686161202000] }),
      symbol: z.array(z.string()).meta({ examples: [['ADAUSDT', 'BNBUSDT']] }),
    }),
  ),
})

export const getSapiV1CapitalWithdrawAddressListHandler = defineHandler({
  response: z.array(
    z.object({
      address: z.string().meta({ examples: ['0xD316E95Fd9E8E237Cb11f8200Babbc5D8D177BA4'] }),
      addressTag: z.string().meta({ examples: ['101764890'] }),
      coin: z.string().meta({ examples: ['BNB'] }),
      name: z.string().meta({ examples: [''] }),
      network: z.string().meta({ examples: ['BNB'] }),
      origin: z.string().meta({ examples: [''] }),
      originType: z.string().meta({ examples: [''] }),
      whiteStatus: z.boolean().meta({ examples: [true] }),
    }),
  ),
})

export const getSapiV1AccountInfoHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
    vipLevel: z.int32().meta({ examples: [0] }),
    isMarginEnabled: z
      .boolean()
      .meta({ description: 'true or false for margin.', examples: [true] }),
    isFutureEnabled: z
      .boolean()
      .meta({ description: 'true or false for futures.', examples: [true] }),
  }),
})

export const getSapiV1SubAccountStatusHandler = defineHandler({
  query: z.object({
    email: z.string().exactOptional(),
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.array(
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
})

export const postSapiV1SubAccountMarginEnableHandler = defineHandler({
  query: z.object({
    email: z.string(),
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
    email: z.string().meta({ examples: ['123@test.com'] }),
    isMarginEnabled: z.boolean(),
  }),
})

export const getSapiV1SubAccountMarginAccountHandler = defineHandler({
  query: z.object({
    email: z.string(),
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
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
      normalBar: z.string().meta({ description: 'Initial margin ratio', examples: ['2.00000000'] }),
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
})

export const getSapiV1SubAccountMarginAccountSummaryHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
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
})

export const postSapiV1SubAccountFuturesEnableHandler = defineHandler({
  query: z.object({
    email: z.string(),
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
    email: z.string().meta({ examples: ['123@test.com'] }),
    isFuturesEnabled: z.boolean(),
  }),
})

export const getSapiV1SubAccountFuturesAccountHandler = defineHandler({
  query: z.object({
    email: z.string().meta({ examples: ['alice@test.com'] }),
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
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
})

export const getSapiV1SubAccountFuturesAccountSummaryHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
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
})

export const getSapiV1SubAccountFuturesPositionRiskHandler = defineHandler({
  query: z.object({
    email: z.string(),
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.array(
    z.object({
      entryPrice: z.string().meta({ examples: ['9975.12000'] }),
      leverage: z.string().meta({ description: 'current initial leverage', examples: ['50'] }),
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
})

export const postSapiV1SubAccountFuturesTransferHandler = defineHandler({
  query: z.object({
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
  response: z.object({ txnId: z.string().meta({ examples: ['2966662589'] }) }),
})

export const postSapiV1SubAccountMarginTransferHandler = defineHandler({
  query: z.object({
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
  response: z.object({ txnId: z.string().meta({ examples: ['2966662589'] }) }),
})

export const postSapiV1SubAccountTransferSubToSubHandler = defineHandler({
  query: z.object({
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
  response: z.object({ txnId: z.string().meta({ examples: ['2966662589'] }) }),
})

export const postSapiV1SubAccountTransferSubToMasterHandler = defineHandler({
  query: z.object({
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
  response: z.object({ txnId: z.string().meta({ examples: ['2966662589'] }) }),
})

export const getSapiV1SubAccountTransferSubUserHistoryHandler = defineHandler({
  query: z.object({
    asset: z
      .string()
      .meta({ examples: ['BNB'] })
      .exactOptional(),
    type: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.array(
    z.object({
      counterParty: z.string().meta({ examples: ['master'] }),
      email: z.string().meta({ examples: ['master@test.com'] }),
      type: z.int32().meta({ description: '1 for transfer in, 2 for transfer out', examples: [1] }),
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
})

export const getSapiV1SubAccountUniversalTransferHandler = defineHandler({
  query: z.object({
    fromEmail: z.string().exactOptional(),
    toEmail: z.string().exactOptional(),
    clientTranId: z.string().exactOptional(),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.array(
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
})

export const postSapiV1SubAccountUniversalTransferHandler = defineHandler({
  query: z.object({
    fromEmail: z.string().exactOptional(),
    toEmail: z.string().exactOptional(),
    fromAccountType: z.enum(['SPOT', 'USDT_FUTURE', 'COIN_FUTURE', 'MARGIN', 'ISOLATED_MARGIN']),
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
  response: z.object({
    tranId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [11945860693] }),
    clientTranId: z.string().meta({ examples: ['11945860694'] }),
  }),
})

export const getSapiV2SubAccountFuturesAccountHandler = defineHandler({
  query: z.object({
    email: z.string(),
    futuresType: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.xor([SubAccountUSDTFuturesDetailsSchema, SubAccountCOINFuturesDetailsSchema]),
})

export const getSapiV2SubAccountFuturesAccountSummaryHandler = defineHandler({
  query: z.object({
    futuresType: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] }),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.xor([SubAccountUSDTFuturesSummarySchema, SubAccountCOINFuturesSummarySchema]),
})

export const getSapiV2SubAccountFuturesPositionRiskHandler = defineHandler({
  query: z.object({
    email: z.string(),
    futuresType: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.xor([
    SubAccountUSDTFuturesPositionRiskSchema,
    SubAccountCOINFuturesPositionRiskSchema,
  ]),
})

export const postSapiV1SubAccountBlvtEnableHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    email: z.string().meta({ examples: ['123@test.com'] }),
    enableBlvt: z.boolean(),
  }),
})

export const postSapiV1ManagedSubaccountDepositHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    tranId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [66157362489] }),
  }),
})

export const getSapiV1ManagedSubaccountAssetHandler = defineHandler({
  query: z.object({
    email: z.string(),
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.array(
    z.object({
      coin: z.string().meta({ examples: ['INJ'] }),
      name: z.string().meta({ examples: ['Injective Protocol'] }),
      totalBalance: z.string().meta({ examples: ['0'] }),
      availableBalance: z.string().meta({ examples: ['0'] }),
      inOrder: z.string().meta({ examples: ['0'] }),
      btcValue: z.string().meta({ examples: ['0'] }),
    }),
  ),
})

export const postSapiV1ManagedSubaccountWithdrawHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    tranId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [66157362489] }),
  }),
})

export const getSapiV1ManagedSubaccountAccountSnapshotHandler = defineHandler({
  query: z.object({
    email: z.string(),
    type: z.string().meta({ examples: ['SPOT'] }),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const getSapiV1ManagedSubaccountQueryTransLogForInvestorHandler = defineHandler({
  query: z.object({
    email: z.string(),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
    count: z.int32().meta({ examples: [2] }),
    managerSubTransferHistoryVos: z.array(
      z.object({
        fromEmail: z.string().meta({ examples: ['test_0_virtual@kq3kno9imanagedsub.com'] }),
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
})

export const getSapiV1ManagedSubaccountQueryTransLogForTradeParentHandler = defineHandler({
  query: z.object({
    email: z.string(),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
    count: z.int32().meta({ examples: [2] }),
    managerSubTransferHistoryVos: z.array(
      z.object({
        fromEmail: z.string().meta({ examples: ['test_0_virtual@kq3kno9imanagedsub.com'] }),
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
})

export const getSapiV1ManagedSubaccountFetchFutureAssetHandler = defineHandler({
  query: z.object({
    email: z.string(),
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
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
})

export const getSapiV1ManagedSubaccountMarginAssetHandler = defineHandler({
  query: z.object({
    email: z.string(),
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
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
})

export const getSapiV1ManagedSubaccountInfoHandler = defineHandler({
  query: z.object({
    email: z.string(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const getSapiV1ManagedSubaccountDepositAddressHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    coin: z.string().meta({ examples: ['USDT'] }),
    address: z.string().meta({ examples: ['0x206c22d833bb0bb2102da6b7c7d4c3eb14bcf73d'] }),
    tag: z.string(),
    url: z
      .string()
      .meta({
        examples: ['https://etherscan.io/address/0x206c22d833bb0bb2102da6b7c7d4c3eb14bcf73d'],
      }),
  }),
})

export const getSapiV1ManagedSubaccountQueryTransLogHandler = defineHandler({
  query: z.object({
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
    count: z.int().meta({ examples: [2] }),
    managerSubTransferHistoryVos: z.array(
      z.object({
        fromEmail: z.string().meta({ examples: ['test_0_virtual@kq3kno9imanagedsub.com'] }),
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
})

export const getSapiV1SubAccountSubAccountApiIpRestrictionHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    ipRestrict: z.string().meta({ examples: ['true'] }),
    ipList: z.array(z.string()).meta({ examples: [['69.210.67.14', '8.34.21.10']] }),
    updateTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1636369557189] }),
    apiKey: z
      .string()
      .meta({ examples: ['k5V49ldtn4tszj6W3hystegdfvmGbqDzjmkCtpTvC0G74WhK7yd4rfCTo4lShf'] }),
  }),
})

export const deleteSapiV1SubAccountSubAccountApiIpRestrictionIpListHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    ipRestrict: z.string().meta({ examples: ['true'] }),
    ipList: z.array(z.string()).meta({ examples: [['69.210.67.14', 'thirdPartyName']] }),
    updateTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1636369557189] }),
    apiKey: z
      .string()
      .meta({ examples: ['k5V49ldtn4tszj6W3hystegdfvmGbqDzjmkCtpTvC0G74WhK7yd4rfCTo4lShf'] }),
  }),
})

export const getSapiV1SubAccountTransactionStatisticsHandler = defineHandler({
  query: z.object({
    email: z.string(),
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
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
})

export const postSapiV1SubAccountEoptionsEnableHandler = defineHandler({
  query: z.object({
    email: z.string(),
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
    email: z.string().meta({ examples: ['alice@test.com'] }),
    isEOptionsEnabled: z.boolean().meta({ examples: [true] }),
  }),
})

export const postSapiV2SubAccountSubAccountApiIpRestrictionHandler = defineHandler({
  query: z.object({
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
  response: z.object({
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
      .meta({ examples: ['k5V49ldtn4tszj6W3hystegdfvmGbqDzjmkCtpTvC0G74WhK7yd4rfCTo4lShf'] }),
  }),
})

export const getSapiV4SubAccountAssetsHandler = defineHandler({
  query: z.object({
    email: z.string(),
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
    balances: z.array(
      z.object({
        asset: z.string().meta({ examples: ['BNB'] }),
        free: z.string().meta({ examples: ['10000'] }),
        locked: z.string().meta({ examples: ['0'] }),
      }),
    ),
  }),
})

export const putSapiV1UserDataStreamHandler = defineHandler({
  query: z.object({
    listenKey: z
      .string()
      .meta({ examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'] })
      .exactOptional(),
  }),
  response: z.object({}),
})

export const postSapiV1UserDataStreamHandler = defineHandler({
  response: z.object({
    listenKey: z
      .string()
      .meta({ examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'] }),
  }),
})

export const deleteSapiV1UserDataStreamHandler = defineHandler({
  query: z.object({
    listenKey: z
      .string()
      .meta({ examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'] })
      .exactOptional(),
  }),
  response: z.object({}),
})

export const putSapiV1UserDataStreamIsolatedHandler = defineHandler({
  query: z.object({
    listenKey: z
      .string()
      .meta({ examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'] })
      .exactOptional(),
  }),
  response: z.object({}),
})

export const postSapiV1UserDataStreamIsolatedHandler = defineHandler({
  response: z.object({
    listenKey: z
      .string()
      .meta({ examples: ['T3ee22BIYuWqmvne0HNq2A2WsFlEtLhvWCtItw6ffhhdmjifQ2tRbuKkTHhr'] }),
  }),
})

export const deleteSapiV1UserDataStreamIsolatedHandler = defineHandler({
  query: z.object({
    listenKey: z
      .string()
      .meta({ examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'] })
      .exactOptional(),
  }),
  response: z.object({}),
})

export const getSapiV1FiatOrdersHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
    code: z.string().meta({ examples: ['000000'] }),
    message: z.string().meta({ examples: ['success'] }),
    data: z.array(
      z.object({
        orderNo: z.string().meta({ examples: ['7d76d611-0568-4f43-afb6-24cac7767365'] }),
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
})

export const getSapiV1FiatPaymentsHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
    code: z.string().meta({ examples: ['000000'] }),
    message: z.string().meta({ examples: ['success'] }),
    data: z.array(
      z.object({
        orderNo: z.string().meta({ examples: ['353fca443f06466db0c4dc89f94f027a'] }),
        sourceAmount: z.string().meta({ description: 'Fiat trade amount', examples: ['20.00'] }),
        fiatCurrency: z.string().meta({ description: 'Fiat token', examples: ['EUR'] }),
        obtainAmount: z.string().meta({ description: 'Crypto trade amount', examples: ['4.462'] }),
        cryptoCurrency: z.string().meta({ description: 'Crypto token', examples: ['LUNA'] }),
        totalFee: z.string().meta({ description: 'Trade fee', examples: ['0.2'] }),
        price: z.string().meta({ examples: ['4.437472'] }),
        status: z
          .string()
          .meta({ description: 'Processing, Completed, Failed, Refunded', examples: ['Failed'] }),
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
})

export const getSapiV1LendingProjectListHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.array(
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
})

export const postSapiV1LendingCustomizedFixedPurchaseHandler = defineHandler({
  query: z.object({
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
  response: z.object({ purchaseId: z.string().meta({ examples: ['18356'] }) }),
})

export const getSapiV1LendingProjectPositionListHandler = defineHandler({
  query: z.object({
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
  response: z.array(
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
})

export const postSapiV1LendingPositionChangedHandler = defineHandler({
  query: z.object({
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
  response: z.object({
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
})

export const getSapiV1MiningPubAlgoListHandler = defineHandler({
  response: z.object({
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
})

export const getSapiV1MiningPubCoinListHandler = defineHandler({
  response: z.object({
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
})

export const getSapiV1MiningWorkerDetailHandler = defineHandler({
  query: z.object({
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
  response: z.object({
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
          .meta({ description: 'Mining Account name', examples: ['bhdc1.16A10404B'] }),
        type: z.string().meta({ description: 'Type of hourly hashrate', examples: ['H_hashrate'] }),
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
})

export const getSapiV1MiningWorkerListHandler = defineHandler({
  query: z.object({
    algo: z.string(),
    userName: z.string(),
    pageIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sort: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    sortColumn: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    workerStatus: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
            .meta({ description: 'Status：1 valid, 2 invalid, 3 no longer valid', examples: [3] }),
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
})

export const getSapiV1MiningPaymentListHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
          hashTransfer: z.int().meta({ description: 'Transferred Hashrate', examples: [null] }),
          transferAmount: z.number().meta({ description: 'Transferred Income', examples: [null] }),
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
            .meta({ description: 'Status：0:Unpaid, 1:Paying  2：Paid', examples: [2] }),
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
})

export const getSapiV1MiningPaymentOtherHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
          status: z.int32().meta({ description: '0:Unpaid, 1:Paying  2：Paid', examples: [2] }),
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
})

export const getSapiV1MiningHashTransferConfigDetailsListHandler = defineHandler({
  query: z.object({
    pageIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
          algoName: z.string().meta({ description: 'Transfer algorithm', examples: ['Ethash'] }),
          hashRate: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Transferred Hashrate quantity', examples: [5000000] }),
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
            .meta({ description: '0 Processing, 1：Cancelled, 2：Terminated ', examples: [1] }),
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
})

export const getSapiV1MiningHashTransferProfitDetailsHandler = defineHandler({
  query: z.object({
    configId: z.string(),
    userName: z.string(),
    pageIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
            .meta({ description: 'Transfer out of sub-account', examples: ['test4001'] }),
          toPoolUsername: z
            .string()
            .meta({ description: 'Transfer into subaccount', examples: ['pop'] }),
          algoName: z.string().meta({ description: 'Transfer algorithm', examples: ['sha256'] }),
          hashRate: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Transferred Hashrate quantity', examples: [200000000000] }),
          day: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Transfer date', examples: [20201213] }),
          amount: z.number().meta({ description: 'Transfer income', examples: [0.2256872] }),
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
})

export const postSapiV1MiningHashTransferConfigHandler = defineHandler({
  query: z.object({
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
  response: z.object({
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
})

export const postSapiV1MiningHashTransferConfigCancelHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    code: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [0] }),
    msg: z.string().meta({ examples: [''] }),
    data: z.boolean(),
  }),
})

export const getSapiV1MiningStatisticsUserStatusHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    code: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [0] }),
    msg: z.string().meta({ examples: [''] }),
    data: z.object({
      fifteenMinHashRate: z.string().meta({ examples: ['457835490067496409.00000000'] }),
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
})

export const getSapiV1MiningStatisticsUserListHandler = defineHandler({
  query: z.object({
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
  response: z.object({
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
})

export const getSapiV1MiningPaymentUidHandler = defineHandler({
  query: z.object({
    algo: z.string(),
    startDate: z.string().exactOptional(),
    endDate: z.string().exactOptional(),
    pageIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
          type: z.int32().meta({ description: '0:Referral 1:Refund 2:Rebate', examples: [2] }),
          puid: z.int32().meta({ description: 'puid', examples: [59985472] }),
          subName: z.string().meta({ description: 'Mining account', examples: ['vdvaghani'] }),
          amount: z.number().meta({ examples: [0.09186957] }),
        }),
      ),
      totalNum: z.int32().meta({ examples: [3] }),
      pageSize: z.int32().meta({ examples: [20] }),
    }),
  }),
})

export const getSapiV1FuturesTransferHandler = defineHandler({
  query: z.object({
    asset: z.string().meta({ examples: ['BTC'] }),
    startTime: z.coerce.bigint().pipe(z.int64()),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    current: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const postSapiV1FuturesTransferHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    tranId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [100000001] }),
  }),
})

export const getSapiV1FuturesHistDataLinkHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    data: z.array(
      z.object({
        day: z.string().meta({ examples: ['2023-06-30'] }),
        url: z
          .string()
          .meta({
            examples: ['https://bin-prod-user-rebate-bucket.s3.ap-northeast-1.amazonaws.com/xxx'],
          }),
      }),
    ),
  }),
})

export const postSapiV1AlgoFuturesNewOrderVpHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    clientAlgoId: z.string().meta({ examples: ['00358ce6a268403398bd34eaa36dffe7'] }),
    success: z.boolean().meta({ examples: [true] }),
    code: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [0] }),
    msg: z.string().meta({ examples: ['OK'] }),
  }),
})

export const postSapiV1AlgoFuturesNewOrderTwapHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    clientAlgoId: z.string().meta({ examples: ['00358ce6a268403398bd34eaa36dffe7'] }),
    success: z.boolean().meta({ examples: [true] }),
    code: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [0] }),
    msg: z.string().meta({ examples: ['OK'] }),
  }),
})

export const deleteSapiV1AlgoFuturesOrderHandler = defineHandler({
  query: z.object({
    algoId: z.coerce.bigint().pipe(z.int64()),
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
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
})

export const getSapiV1AlgoFuturesOpenOrdersHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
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
          clientAlgoId: z.string().meta({ examples: ['d7096549481642f8a0bb69e9e2e31f2e'] }),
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
})

export const getSapiV1AlgoFuturesHistoricalOrdersHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
        clientAlgoId: z.string().meta({ examples: ['d7096549481642f8a0bb69e9e2e31f2e'] }),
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
})

export const getSapiV1AlgoFuturesSubOrdersHandler = defineHandler({
  query: z.object({
    algoId: z.coerce.bigint().pipe(z.int64()),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const postSapiV1AlgoSpotNewOrderTwapHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
    clientAlgoId: z.string().meta({ examples: ['65ce1630101a480b85915d7e11fd5078'] }),
    success: z.boolean().meta({ examples: [true] }),
    code: z.int().meta({ examples: [0] }),
    msg: z.string().meta({ examples: ['OK'] }),
  }),
})

export const deleteSapiV1AlgoSpotOrderHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    algoId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [14511] }),
    success: z.boolean().meta({ examples: [true] }),
    code: z.int().meta({ examples: [0] }),
    msg: z.string().meta({ examples: ['OK'] }),
  }),
})

export const getSapiV1AlgoSpotOpenOrdersHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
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
        clientAlgoId: z.string().meta({ examples: ['d7096549481642f8a0bb69e9e2e31f2e'] }),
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
})

export const getSapiV1AlgoSpotHistoricalOrdersHandler = defineHandler({
  query: z.object({
    symbol: z.string().meta({ examples: ['BNBUSDT'] }),
    side: z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
        clientAlgoId: z.string().meta({ examples: ['d7096549481642f8a0bb69e9e2e31f2e'] }),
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
})

export const getSapiV1AlgoSpotSubOrdersHandler = defineHandler({
  query: z.object({
    algoId: z.coerce.bigint().pipe(z.int64()),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const getSapiV1PortfolioAccountHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
    uniMMR: z
      .string()
      .meta({
        description: 'Classic Portfolio margin account maintenance margin rate',
        examples: ['1.87987800'],
      }),
    accountEquity: z
      .string()
      .meta({ description: 'Account equity, unit is USD', examples: ['122607.35137903'] }),
    actualEquity: z
      .string()
      .meta({ description: 'Actual equity, unit is USD', examples: ['142607.35137903'] }),
    accountMaintMargin: z
      .string()
      .meta({
        description: 'Classic Portfolio margin account maintenance margin, unit is USD',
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
})

export const getSapiV1PortfolioCollateralRateHandler = defineHandler({
  response: z.array(
    z.object({
      asset: z.string().meta({ examples: ['USDC'] }),
      collateralRate: z.string().meta({ examples: ['1.0000'] }),
    }),
  ),
})

export const getSapiV2PortfolioCollateralRateHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.array(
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
})

export const getSapiV1PortfolioPmLoanHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
    asset: z.string().meta({ examples: ['BUSD'] }),
    amount: z.string().meta({ examples: ['579.45'] }),
  }),
})

export const postSapiV1PortfolioRepayHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    tranId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [58203331886213500] }),
  }),
})

export const getSapiV1PortfolioInterestHistoryHandler = defineHandler({
  query: z.object({
    asset: z.string().meta({ examples: ['BTC'] }),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.array(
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
})

export const getSapiV1PortfolioAssetIndexPriceHandler = defineHandler({
  query: z.object({
    asset: z
      .string()
      .meta({ examples: ['BTC'] })
      .exactOptional(),
  }),
  response: z.array(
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
})

export const postSapiV1PortfolioAutoCollectionHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({ msg: z.string().meta({ examples: ['success'] }) }),
})

export const postSapiV1PortfolioBnbTransferHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    tranId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [100000001] }),
  }),
})

export const getSapiV1PortfolioRepayFuturesSwitchHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({ autoRepay: z.boolean().meta({ examples: [true] }) }),
})

export const postSapiV1PortfolioRepayFuturesSwitchHandler = defineHandler({
  query: z.object({
    autoRepay: z.stringbool().meta({ examples: [true] }),
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({ msg: z.string().meta({ examples: ['success'] }) }),
})

export const postSapiV1PortfolioRepayFuturesNegativeBalanceHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({ msg: z.string().meta({ examples: ['success'] }) }),
})

export const getSapiV1PortfolioMarginAssetLeverageHandler = defineHandler({
  response: z.array(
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
})

export const postSapiV1PortfolioAssetCollectionHandler = defineHandler({
  query: z.object({
    asset: z.string().meta({ examples: ['BTC'] }),
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({ msg: z.string().meta({ examples: ['success'] }) }),
})

export const getSapiV1BlvtTokenInfoHandler = defineHandler({
  query: z.object({ tokenName: z.string().exactOptional() }),
  response: z.array(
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
})

export const postSapiV1BlvtSubscribeHandler = defineHandler({
  query: z.object({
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
  response: z.object({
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
    amount: z.string().meta({ description: 'subscribed token amount', examples: ['0.9559090500'] }),
    cost: z.string().meta({ description: 'subscription cost in usdt', examples: ['9.99999995'] }),
    timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1600249972899] }),
  }),
})

export const getSapiV1BlvtSubscribeRecordHandler = defineHandler({
  query: z.object({
    tokenName: z.string().exactOptional(),
    id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1] }),
    tokenName: z.string().meta({ examples: ['LINKUP'] }),
    amount: z.string().meta({ description: 'Subscription amount', examples: ['0.54216292'] }),
    nav: z.string().meta({ description: 'NAV price of subscription', examples: ['18.42621386'] }),
    fee: z.string().meta({ description: 'Subscription fee in usdt', examples: ['0.00999000'] }),
    totalCharge: z
      .string()
      .meta({ description: 'Subscription cost in usdt', examples: ['9.99999991'] }),
    timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1599127217916] }),
  }),
})

export const postSapiV1BlvtRedeemHandler = defineHandler({
  query: z.object({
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
  response: z.object({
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
    amount: z.string().meta({ description: 'Redemption value in usdt', examples: ['10.05022099'] }),
    timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1600250279614] }),
  }),
})

export const getSapiV1BlvtRedeemRecordHandler = defineHandler({
  query: z.object({
    tokenName: z.string().exactOptional(),
    id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.array(
    z.object({
      id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [1] }),
      tokenName: z.string().meta({ examples: ['LINKUP'] }),
      amount: z.string().meta({ description: 'Redemption amount', examples: ['0.54216292'] }),
      nav: z.string().meta({ description: 'NAV of redemption', examples: ['18.36345064'] }),
      fee: z.string().meta({ description: 'Reemption fee', examples: ['0.00995598'] }),
      netProceed: z
        .string()
        .meta({ description: 'Net redemption value in usdt', examples: ['9.94602604'] }),
      timestamp: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ examples: [1599128003050] }),
    }),
  ),
})

export const getSapiV1BlvtUserLimitHandler = defineHandler({
  query: z.object({
    tokenName: z.string().exactOptional(),
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.array(
    z.object({
      tokenName: z.string().meta({ examples: ['LINKUP'] }),
      userDailyTotalPurchaseLimit: z.string().meta({ description: 'USDT', examples: ['1000'] }),
      userDailyTotalRedeemLimit: z.string().meta({ description: 'USDT', examples: ['1000'] }),
    }),
  ),
})

export const getSapiV1C2cOrderMatchListUserOrderHistoryHandler = defineHandler({
  query: z.object({
    tradeType: z.enum(['BUY', 'SELL']),
    startTimestamp: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTimestamp: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    rows: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
        unitPrice: z.string().meta({ description: 'Unit Price (in Fiat)', examples: ['6.68'] }),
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
})

export const getSapiV1LoanVipOngoingOrdersHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const postSapiV1LoanVipRepayHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    loanCoin: z.string().meta({ examples: ['BUSD'] }),
    repayAmount: z.string().meta({ examples: ['200.5'] }),
    remainingPrincipal: z.string().meta({ examples: ['100.5'] }),
    remainingInterest: z.string().meta({ examples: ['0'] }),
    collateralCoin: z.string().meta({ examples: ['BNB,BTC,ETH'] }),
    currentLTV: z.string().meta({ examples: ['0.25'] }),
    repayStatus: z.string().meta({ description: 'Repaid, Repaying, Failed', examples: ['Repaid'] }),
  }),
})

export const getSapiV1LoanVipRepayHistoryHandler = defineHandler({
  query: z.object({
    orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    loanCoin: z
      .string()
      .meta({ examples: ['BUSD'] })
      .exactOptional(),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    current: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const getSapiV1LoanVipCollateralAccountHandler = defineHandler({
  query: z.object({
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
  response: z.object({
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
})

export const postSapiV1LoanVipBorrowHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
    loanAccountId: z.string().meta({ examples: ['12345678'] }),
    requestId: z.string().meta({ examples: ['12345678'] }),
    loanCoin: z.string().meta({ examples: ['BTC'] }),
    isFlexibleRate: z.string().meta({ examples: ['No'] }),
    loanAmount: z.string().meta({ examples: ['100.55'] }),
    collateralAccountId: z.string().meta({ examples: ['12345678,12345678,12345678'] }),
    collateralCoin: z.string().meta({ examples: ['BUSD,USDT,ETH'] }),
    loanTerm: z
      .string()
      .meta({ examples: ['30'] })
      .exactOptional(),
  }),
})

export const getSapiV1LoanVipLoanableDataHandler = defineHandler({
  query: z.object({
    loanCoin: z
      .string()
      .meta({ examples: ['BUSD'] })
      .exactOptional(),
    vipLevel: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const getSapiV1LoanVipCollateralDataHandler = defineHandler({
  query: z.object({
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
  response: z.object({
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
})

export const getSapiV1LoanVipRequestDataHandler = defineHandler({
  query: z.object({
    current: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
    total: z.int().meta({ examples: [1] }),
    rows: z.array(
      z.object({
        loanAccountId: z.string().meta({ examples: ['12345678'] }),
        orderId: z.string().meta({ examples: ['12345678'] }),
        requestId: z.string().meta({ examples: ['12345678'] }),
        loanCoin: z.string().meta({ examples: ['BTC'] }),
        loanAmount: z.string().meta({ examples: ['100.5'] }),
        collateralAccountId: z.string().meta({ examples: ['12345678,12345678,12345678'] }),
        collateralCoin: z.string().meta({ examples: ['BUSD,USDT,ETH'] }),
        loanTerm: z.int().meta({ examples: ['30'] }),
        status: z.int().meta({ examples: ['Repaid'] }),
      }),
    ),
  }),
})

export const getSapiV1LoanVipRequestInterestRateHandler = defineHandler({
  query: z.object({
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
  response: z.array(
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
})

export const postSapiV1LoanVipRenewHandler = defineHandler({
  query: z.object({
    orderId: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    loanTerm: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
    loanAccountId: z.string().meta({ examples: ['12345678'] }),
    loanCoin: z.string().meta({ examples: ['BTC'] }),
    loanAmount: z.string().meta({ examples: ['100.55'] }),
    collateralAccountId: z.string().meta({ examples: ['12345677,12345678,12345679'] }),
    collateralCoin: z.string().meta({ examples: ['BUSD,USDT,ETH'] }),
    loanTerm: z.string().meta({ examples: ['30'] }),
  }),
})

export const getSapiV1LoanIncomeHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.array(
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
})

export const postSapiV1LoanBorrowHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
    loanCoin: z.string().meta({ examples: ['BUSD'] }),
    loanAmount: z.string().meta({ examples: ['100.5'] }),
    collateralCoin: z.string().meta({ examples: ['BNB'] }),
    collateralAmount: z.string().meta({ examples: ['50.5'] }),
    hourlyInterestRate: z.string().meta({ examples: ['0.001234'] }),
    orderId: z.string().meta({ examples: ['100000001'] }),
  }),
})

export const getSapiV1LoanBorrowHistoryHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const getSapiV1LoanOngoingOrdersHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const postSapiV1LoanRepayHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.xor([RepaymentInfoSchema, RepaymentInfo2Schema]),
})

export const getSapiV1LoanRepayHistoryHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const postSapiV1LoanAdjustLtvHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    loanCoin: z.string().meta({ examples: ['BUSD'] }),
    collateralCoin: z.string().meta({ examples: ['BNB'] }),
    direction: z.string().meta({ examples: ['ADDITIONAL'] }),
    amount: z.string().meta({ examples: ['5.235'] }),
    currentLTV: z.string().meta({ examples: ['0.52'] }),
  }),
})

export const getSapiV1LoanLtvAdjustmentHistoryHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const getSapiV1LoanLoanableDataHandler = defineHandler({
  query: z.object({
    loanCoin: z
      .string()
      .meta({ examples: ['BUSD'] })
      .exactOptional(),
    vipLevel: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const getSapiV1LoanCollateralDataHandler = defineHandler({
  query: z.object({
    collateralCoin: z
      .string()
      .meta({ examples: ['BNB'] })
      .exactOptional(),
    vipLevel: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const getSapiV1LoanRepayCollateralRateHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    loanCoin: z.string().meta({ examples: ['BUSD'] }),
    collateralCoin: z.string().meta({ examples: ['BUSD'] }),
    repayAmount: z.string().meta({ examples: ['1000'] }),
    rate: z
      .string()
      .meta({ description: 'rate of collateral coin/loan coin', examples: ['300.36781234'] }),
  }),
})

export const postSapiV1LoanCustomizeMarginCallHandler = defineHandler({
  query: z.object({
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
  response: z.object({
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
})

export const postSapiV2LoanFlexibleBorrowHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    loanCoin: z.string().meta({ examples: ['BUSD'] }),
    loanAmount: z.string().meta({ examples: ['100.5'] }),
    collateralCoin: z
      .string()
      .meta({ examples: ['BNB'] })
      .exactOptional(),
    collateralAmount: z.string().meta({ examples: ['50.5'] }),
    status: z.string().meta({ examples: ['Succeeds'] }),
  }),
})

export const getSapiV2LoanFlexibleOngoingOrdersHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const getSapiV2LoanFlexibleBorrowHistoryHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const postSapiV2LoanFlexibleRepayHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    loanCoin: z.string().meta({ examples: ['BUSD'] }),
    collateralCoin: z.string().meta({ examples: ['BNB'] }),
    remainingDebt: z.string().meta({ examples: ['50.5'] }),
    remainingCollateral: z.string().meta({ examples: ['50.5'] }),
    fullRepayment: z.boolean().meta({ examples: [false] }),
    currentLTV: z.string().meta({ examples: ['50.5'] }),
    repayStatus: z.string().meta({ description: 'Repaid, Repaying, Failed', examples: ['Repaid'] }),
  }),
})

export const getSapiV2LoanFlexibleRepayHistoryHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const postSapiV2LoanFlexibleAdjustLtvHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    loanCoin: z.string().meta({ examples: ['BUSD'] }),
    collateralCoin: z.string().meta({ examples: ['BNB'] }),
    direction: z.string().meta({ examples: ['ADDITIONAL'] }),
    adjustmentAmount: z.string().meta({ examples: ['5.235'] }),
    currentLTV: z.string().meta({ examples: ['0.235'] }),
  }),
})

export const getSapiV2LoanFlexibleLtvAdjustmentHistoryHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const getSapiV2LoanFlexibleLoanableDataHandler = defineHandler({
  query: z.object({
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
  response: z.object({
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
})

export const getSapiV2LoanFlexibleCollateralDataHandler = defineHandler({
  query: z.object({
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
  response: z.object({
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
})

export const getSapiV1PayTransactionsHandler = defineHandler({
  query: z.object({
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const getSapiV1ConvertExchangeInfoHandler = defineHandler({
  query: z.object({
    fromAsset: z
      .string()
      .meta({ examples: ['BTC'] })
      .exactOptional(),
    toAsset: z
      .string()
      .meta({ examples: ['USDT'] })
      .exactOptional(),
  }),
  response: z.array(
    z.object({
      fromAsset: z.string().meta({ examples: ['BTC'] }),
      toAsset: z.string().meta({ examples: ['USDT'] }),
      fromAssetMinAmount: z.string().meta({ examples: ['0.0004'] }),
      fromAssetMaxAmount: z.string().meta({ examples: ['50'] }),
      toAssetMinAmount: z.string().meta({ examples: ['20'] }),
      toAssetMaxAmount: z.string().meta({ examples: ['2500000'] }),
    }),
  ),
})

export const getSapiV1ConvertAssetInfoHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.array(
    z.object({
      asset: z.string().meta({ examples: ['BTC'] }),
      fraction: z.int32().meta({ examples: [8] }),
    }),
  ),
})

export const postSapiV1ConvertGetQuoteHandler = defineHandler({
  query: z.object({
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
  response: z.object({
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
})

export const postSapiV1ConvertAcceptQuoteHandler = defineHandler({
  query: z.object({
    quoteId: z.string().meta({ examples: [1000] }),
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
    orderId: z.string().meta({ examples: ['933256278426274426'] }),
    createTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1623381330472] }),
    orderStatus: z.string().meta({ examples: ['PROCESS'] }),
  }),
})

export const getSapiV1ConvertOrderStatusHandler = defineHandler({
  query: z.object({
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
  response: z.object({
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
})

export const postSapiV1ConvertLimitPlaceOrderHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    orderId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: ['1603680255057330400'] }),
    status: z.string().meta({ examples: ['PROCESS'] }),
  }),
})

export const postSapiV1ConvertLimitCancelOrderHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    orderId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1603680255057330400] }),
    status: z.string().meta({ examples: ['CANCELED'] }),
  }),
})

export const getSapiV1ConvertLimitQueryOpenOrdersHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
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
})

export const getSapiV1ConvertTradeFlowHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
        ratio: z.string().meta({ description: 'price ratio', examples: ['0.00307702'] }),
        inverseRatio: z.string().meta({ description: 'inverse price', examples: ['324.99'] }),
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
})

export const getSapiV1RebateTaxQueryHandler = defineHandler({
  query: z.object({
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
              description: 'rebate type：1 is commission rebate，2 is referral kickback',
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
})

export const getSapiV1NftHistoryTransactionsHandler = defineHandler({
  query: z.object({
    orderType: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] }),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [50] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const getSapiV1NftHistoryDepositHandler = defineHandler({
  query: z.object({
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [50] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const getSapiV1NftHistoryWithdrawHandler = defineHandler({
  query: z.object({
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [50] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
    total: z.int32().meta({ examples: [178] }),
    list: z.array(
      z.object({
        network: z.string().meta({ examples: ['ETH'] }),
        txID: z
          .string()
          .meta({
            examples: ['0x2be5eed31d787fdb4880bc631c8e76bdfb6150e137f5cf1732e0416ea206f57f'],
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
})

export const getSapiV1NftUserGetAssetHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [50] })
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
    total: z.int32().meta({ examples: [347] }),
    list: z.array(
      z.object({
        network: z.string().meta({ examples: ['BSC'] }),
        contractAddress: z.string().meta({ examples: ['REGULAR11234567891779'] }),
        tokenId: z.string().meta({ examples: ['100900000017'] }),
      }),
    ),
  }),
})

export const postSapiV1GiftcardCreateCodeHandler = defineHandler({
  query: z.object({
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
  response: z.object({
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
})

export const postSapiV1GiftcardRedeemCodeHandler = defineHandler({
  query: z.object({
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
  response: z.object({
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
})

export const getSapiV1GiftcardVerifyHandler = defineHandler({
  query: z.object({
    referenceNo: z.string(),
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
    code: z.string().meta({ examples: ['000000'] }),
    message: z.string().meta({ examples: ['success'] }),
    data: z.object({
      valid: z.boolean(),
      token: z.string().meta({ examples: ['BNB'] }),
      amount: z.string().meta({ examples: ['0.00000001'] }),
    }),
    success: z.boolean(),
  }),
})

export const getSapiV1GiftcardCryptographyRsaPublicKeyHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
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
})

export const postSapiV1GiftcardBuyCodeHandler = defineHandler({
  query: z.object({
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
  response: z.object({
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
})

export const getSapiV1GiftcardBuyCodeTokenLimitHandler = defineHandler({
  query: z.object({
    baseToken: z.string(),
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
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
})

export const getSapiV1LendingAutoInvestTargetAssetListHandler = defineHandler({
  query: z.object({
    targetAsset: z.string().exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    current: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const getSapiV1LendingAutoInvestTargetAssetRoiListHandler = defineHandler({
  query: z.object({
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
  response: z.array(
    z.object({
      date: z.string().meta({ examples: ['1648378800000'] }),
      simulateRoi: z.string().meta({ examples: ['1.75'] }),
    }),
  ),
})

export const getSapiV1LendingAutoInvestAllAssetHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
    targetAssets: z.array(z.string().meta({ examples: [['BTC', 'BNB']] })),
    sourceAssets: z.array(z.string().meta({ examples: [['BTC', 'BNB']] })),
  }),
})

export const getSapiV1LendingAutoInvestSourceAssetListHandler = defineHandler({
  query: z.object({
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
  response: z.object({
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
})

export const postSapiV1LendingAutoInvestPlanAddHandler = defineHandler({
  query: z.object({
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
    subscriptionCycle: z.enum(['H1', 'H4', 'H8', 'H12', 'WEEKLY', 'DAILY', 'MONTHLY', 'BI_WEEKLY']),
    subscriptionStartDay: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
    planId: z.int().meta({ examples: [12345] }),
    nextExecutionDateTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1648378800000] }),
  }),
})

export const postSapiV1LendingAutoInvestPlanEditHandler = defineHandler({
  query: z.object({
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
    subscriptionCycle: z.enum(['H1', 'H4', 'H8', 'H12', 'WEEKLY', 'DAILY', 'MONTHLY', 'BI_WEEKLY']),
    subscriptionStartDay: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
    planId: z.int().meta({ examples: [12345] }),
    nextExecutionDateTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1648378800000] }),
  }),
})

export const postSapiV1LendingAutoInvestPlanEditStatusHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    planId: z.int().meta({ examples: [12345] }),
    nextExecutionDateTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1648378800000] }),
    status: z.string().meta({ examples: ['ONGOING'] }),
  }),
})

export const getSapiV1LendingAutoInvestPlanListHandler = defineHandler({
  query: z.object({
    planType: z.string(),
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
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
})

export const getSapiV1LendingAutoInvestPlanIdHandler = defineHandler({
  query: z.object({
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
  response: z.object({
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
})

export const getSapiV1LendingAutoInvestHistoryListHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
    current: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.array(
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
})

export const getSapiV1LendingAutoInvestIndexInfoHandler = defineHandler({
  query: z.object({
    indexId: z.coerce.bigint().pipe(z.int64()),
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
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
})

export const getSapiV1LendingAutoInvestIndexUserSummaryHandler = defineHandler({
  query: z.object({
    indexId: z.coerce.bigint().pipe(z.int64()),
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
    indexId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1] }),
    totalInvestedInUSD: z.string().meta({ examples: ['114.555'] }),
    currentInvestedInUSD: z.string().meta({ description: 'current invest', examples: ['101.2'] }),
    pnlInUSD: z
      .string()
      .meta({ description: 'PNL of the plan in USD based on current amount', examples: ['101.2'] }),
    roi: z
      .string()
      .meta({ description: 'ROI of the plan based on current amount', examples: ['1.023'] }),
    assetAllocation: z.array(
      z.object({
        targetAsset: z.string().meta({ description: 'for pie chart', examples: ['ADA'] }),
        allocation: z.string().meta({ examples: ['10'] }),
      }),
    ),
    details: z.array(
      z.object({
        targetAsset: z.string().meta({ examples: ['ADA'] }),
        averagePriceInUSD: z
          .string()
          .meta({ description: 'average price of the asset in USD', examples: ['3.4'] }),
        totalInvestedInUSD: z
          .string()
          .meta({
            description: 'total source asset invested for this target asset in equivilent of USD',
            examples: ['222.21'],
          }),
        currentInvestedInUSD: z
          .string()
          .meta({ description: 'current invest', examples: ['101.2'] }),
        purchasedAmount: z
          .string()
          .meta({ description: 'purchased amount of target asset', examples: ['122.2'] }),
        pnlInUSD: z.string().meta({ description: 'PNL denominated in USD', examples: ['109.2'] }),
        roi: z.string().meta({ description: 'ROI calculated in decimal', examples: ['0.2'] }),
        percentage: z
          .string()
          .meta({
            description: "asset allocation in the plan. If it's single plan, then it's 100",
            examples: ['10'],
          }),
        availableAmount: z.string().meta({ examples: ['122.12345678'] }),
        redeemedAmount: z.string().meta({ examples: ['122'] }),
        assetValueInUSD: z.string().meta({ examples: ['101'] }),
      }),
    ),
  }),
})

export const postSapiV1LendingAutoInvestOneOffHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    transactionId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [12345] }),
    waitSecond: z.int32().meta({ examples: [5] }),
  }),
})

export const getSapiV1LendingAutoInvestOneOffStatusHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    transactionId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [12345] }),
    status: z.string().meta({ examples: ['SUCCESS'] }),
  }),
})

export const postSapiV1LendingAutoInvestRedeemHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
    redemptionId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [12345] }),
  }),
})

export const getSapiV1LendingAutoInvestRedeemHistoryHandler = defineHandler({
  query: z.object({
    requestId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [12345] }),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    current: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.array(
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
})

export const getSapiV1LendingAutoInvestRebalanceHistoryHandler = defineHandler({
  query: z.object({
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    current: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.array(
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
})

export const postSapiV2EthStakingEthStakeHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    success: z.boolean().meta({ examples: [true] }),
    wbethAmount: z.string().meta({ examples: ['0.23092091'] }),
    conversionRatio: z
      .string()
      .meta({ description: 'ETH amount per 1 WBETH', examples: ['1.001212342342'] }),
  }),
})

export const postSapiV1EthStakingEthRedeemHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    success: z.boolean().meta({ examples: [true] }),
    arrivalTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1575018510000] }),
    ethAmount: z.string().meta({ examples: ['0.23092091'] }),
    conversionRatio: z.string().meta({ examples: ['1.00121234'] }),
  }),
})

export const getSapiV1EthStakingEthHistoryStakingHistoryHandler = defineHandler({
  query: z.object({
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    current: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
    rows: z.array(
      z.object({
        time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1575018510000] }),
        asset: z.string().meta({ examples: ['ETH'] }),
        amount: z.string().meta({ examples: ['21312.23223'] }),
        status: z.string().meta({ description: 'PENDING, SUCCESS, FAILED', examples: ['SUCCESS'] }),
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
})

export const getSapiV1EthStakingEthHistoryRedemptionHistoryHandler = defineHandler({
  query: z.object({
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    current: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
        status: z.string().meta({ description: 'PENDING, SUCCESS, FAILED', examples: ['SUCCESS'] }),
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
})

export const getSapiV1EthStakingEthHistoryRewardsHistoryHandler = defineHandler({
  query: z.object({
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    current: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
    rows: z.array(
      z.object({
        time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1575018510000] }),
        asset: z.string().meta({ examples: ['ETH'] }),
        holding: z.string().meta({ description: 'BETH holding balance', examples: ['2.3223'] }),
        amount: z.string().meta({ description: 'Distributed rewards', examples: ['0.23223'] }),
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
})

export const getSapiV1EthStakingEthQuotaHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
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
})

export const getSapiV1EthStakingEthHistoryRateHistoryHandler = defineHandler({
  query: z.object({
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    current: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
    rows: z.array(
      z.object({
        annualPercentageRate: z.string().meta({ description: 'BETH APR', examples: ['0.5'] }),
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
})

export const getSapiV2EthStakingAccountHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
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
})

export const postSapiV1EthStakingWbethWrapHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    success: z.boolean().meta({ examples: [true] }),
    wbethAmount: z.string().meta({ examples: ['0.22330928'] }),
    exchangeRate: z.string().meta({ examples: ['1.001212343432'] }),
  }),
})

export const getSapiV1EthStakingWbethHistoryWrapHistoryHandler = defineHandler({
  query: z.object({
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    current: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
        status: z.string().meta({ description: 'PENDING, SUCCESS, FAILED', examples: ['SUCCESS'] }),
      }),
    ),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1] }),
  }),
})

export const getSapiV1EthStakingWbethHistoryUnwrapHistoryHandler = defineHandler({
  query: z.object({
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    current: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
        status: z.string().meta({ description: 'PENDING, SUCCESS, FAILED', examples: ['SUCCESS'] }),
      }),
    ),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1] }),
  }),
})

export const getSapiV1EthStakingEthHistoryWbethRewardsHistoryHandler = defineHandler({
  query: z.object({
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    current: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
          .meta({ description: 'Estimated rewards accrued within WBETH', examples: ['0.23223'] }),
        holding: z.string().meta({ description: 'WBETH holding balance', examples: ['2.3223'] }),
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
})

export const getSapiV1CopyTradingFuturesUserStatusHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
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
})

export const getSapiV1CopyTradingFuturesLeadSymbolHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
    code: z.string().meta({ examples: ['000000'] }),
    message: z.string().meta({ examples: ['success'] }),
    data: z.object({
      symbol: z.string().meta({ examples: ['BTCUSDT'] }),
      baseAsset: z.string().meta({ examples: ['BTC'] }),
      quoteAsset: z.string().meta({ examples: ['USDT'] }),
    }),
  }),
})

export const getSapiV1SimpleEarnFlexibleListHandler = defineHandler({
  query: z.object({
    asset: z
      .string()
      .meta({ examples: ['BTC'] })
      .exactOptional(),
    current: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const getSapiV1SimpleEarnLockedListHandler = defineHandler({
  query: z.object({
    asset: z
      .string()
      .meta({ examples: ['BNB'] })
      .exactOptional(),
    current: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const postSapiV1SimpleEarnFlexibleSubscribeHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    purchaseId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [40607] }),
    success: z.boolean().meta({ examples: [true] }),
  }),
})

export const postSapiV1SimpleEarnLockedSubscribeHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    purchaseId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [40607] }),
    positionId: z.string().meta({ examples: ['12345'] }),
    success: z.boolean().meta({ examples: [true] }),
  }),
})

export const postSapiV1SimpleEarnFlexibleRedeemHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    redeemId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [40607] }),
    success: z.boolean().meta({ examples: [true] }),
  }),
})

export const postSapiV1SimpleEarnLockedRedeemHandler = defineHandler({
  query: z.object({
    positionId: z.string(),
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
    redeemId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [40607] }),
    success: z.boolean().meta({ examples: [true] }),
  }),
})

export const getSapiV1SimpleEarnFlexiblePositionHandler = defineHandler({
  query: z.object({
    asset: z.string().exactOptional(),
    productId: z.string().exactOptional(),
    current: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const getSapiV1SimpleEarnLockedPositionHandler = defineHandler({
  query: z.object({
    asset: z.string().exactOptional(),
    positionId: z.string().exactOptional(),
    projectId: z.string().exactOptional(),
    current: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
        rewardAmt: z.string().meta({ description: 'Earned amount', examples: ['5.17181528'] }),
        extraRewardAsset: z
          .string()
          .meta({ description: 'Rewards assets of extra staking type', examples: ['BNB'] }),
        extraRewardAPR: z
          .string()
          .meta({ description: 'APR of extra staking type', examples: ['0.0203'] }),
        estExtraRewardAmt: z
          .string()
          .meta({
            description: 'Rewards of extra staking type, distribute when order expires',
            examples: ['5.17181528'],
          }),
        nextPay: z
          .string()
          .meta({ description: 'Next estimated rewards payment', examples: ['1.29295383'] }),
        nextPayDate: z
          .string()
          .meta({ description: 'Next rewards payment date', examples: ['1646697600000'] }),
        payPeriod: z.string().meta({ description: 'Payment cycle', examples: ['1'] }),
        redeemAmountEarly: z
          .string()
          .meta({ description: 'Early redemption amount', examples: ['2802.24068892'] }),
        rewardsEndDate: z
          .string()
          .meta({ description: 'Rewards accrual end date', examples: ['1651449600000'] }),
        deliverDate: z
          .string()
          .meta({ description: 'Redemption arrival time', examples: ['1651536000000'] }),
        redeemPeriod: z.string().meta({ description: 'Redemption interval', examples: ['1'] }),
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
          .meta({ description: 'When it is true, auto staking can be operated', examples: [true] }),
        type: z
          .string()
          .meta({ description: 'Order type is auto subscribe or normal', examples: ['AUTO'] }),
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
})

export const getSapiV1SimpleEarnAccountHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
    totalAmountInBTC: z.string().meta({ examples: ['0.01067982'] }),
    totalAmountInUSDT: z.string().meta({ examples: ['77.13289230'] }),
    totalFlexibleAmountInBTC: z.string().meta({ examples: ['0.00000000'] }),
    totalFlexibleAmountInUSDT: z.string().meta({ examples: ['0.00000000'] }),
    totalLockedInBTC: z.string().meta({ examples: ['0.01067982'] }),
    totalLockedInUSDT: z.string().meta({ examples: ['77.13289230'] }),
  }),
})

export const getSapiV1SimpleEarnFlexibleHistorySubscriptionRecordHandler = defineHandler({
  query: z.object({
    productId: z.string().exactOptional(),
    purchaseId: z.string().exactOptional(),
    asset: z.string().exactOptional(),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    current: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
          .meta({ description: 'Display if sourceAccount is SPOTANDFUNDING ', examples: ['30'] }),
        amtFromFunding: z
          .string()
          .meta({ description: 'Display if sourceAccount is SPOTANDFUNDING', examples: ['70'] }),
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
})

export const getSapiV1SimpleEarnLockedHistorySubscriptionRecordHandler = defineHandler({
  query: z.object({
    purchaseId: z.string().exactOptional(),
    asset: z.string().exactOptional(),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    current: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
          .meta({ description: 'Display if sourceAccount is SPOTANDFUNDING ', examples: ['30'] }),
        amtFromFunding: z
          .string()
          .meta({ description: 'Display if sourceAccount is SPOTANDFUNDING', examples: ['70'] }),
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
})

export const getSapiV1SimpleEarnFlexibleHistoryRedemptionRecordHandler = defineHandler({
  query: z.object({
    productId: z.string().exactOptional(),
    redeemId: z.string().exactOptional(),
    asset: z.string().exactOptional(),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    current: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [100] })
      .exactOptional(),
  }),
  response: z.object({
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
        destAccount: z.string().meta({ description: 'SPOT, FUNDING', examples: ['SPOT'] }),
        status: z.string().meta({ examples: ['PAID'] }),
      }),
    ),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1] }),
  }),
})

export const getSapiV1SimpleEarnLockedHistoryRedemptionRecordHandler = defineHandler({
  query: z.object({
    positionId: z.string().exactOptional(),
    redeemId: z.string().exactOptional(),
    asset: z.string().exactOptional(),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    current: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
          .meta({ description: 'Loss of profit on early redemption', examples: ['0.00001232'] }),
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
})

export const getSapiV1SimpleEarnFlexibleHistoryRewardsRecordHandler = defineHandler({
  query: z.object({
    productId: z.string().exactOptional(),
    asset: z.string().exactOptional(),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    type: z.string(),
  }),
  response: z.object({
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
})

export const getSapiV1SimpleEarnLockedHistoryRewardsRecordHandler = defineHandler({
  query: z.object({
    positionId: z.string().exactOptional(),
    asset: z.string().exactOptional(),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const postSapiV1SimpleEarnFlexibleSetAutoSubscribeHandler = defineHandler({
  query: z.object({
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
  response: z.object({ success: z.boolean().meta({ examples: [true] }) }),
})

export const postSapiV1SimpleEarnLockedSetAutoSubscribeHandler = defineHandler({
  query: z.object({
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
  response: z.object({ success: z.boolean().meta({ examples: [true] }) }),
})

export const getSapiV1SimpleEarnFlexiblePersonalLeftQuotaHandler = defineHandler({
  query: z.object({
    productId: z.string(),
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({ leftPersonalQuota: z.string().meta({ examples: ['1000'] }) }),
})

export const getSapiV1SimpleEarnLockedPersonalLeftQuotaHandler = defineHandler({
  query: z.object({
    projectId: z.string(),
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({ leftPersonalQuota: z.string().meta({ examples: ['1000'] }) }),
})

export const getSapiV1SimpleEarnFlexibleSubscriptionPreviewHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    totalAmount: z.string().meta({ examples: ['1232.32230982'] }),
    rewardAsset: z.string().meta({ examples: ['BUSD'] }),
    airDropAsset: z.string().meta({ examples: ['BETH'] }),
    estDailyBonusRewards: z.string().meta({ examples: ['0.22759183'] }),
    estDailyRealTimeRewards: z.string().meta({ examples: ['0.22759183'] }),
    estDailyAirdropRewards: z.string().meta({ examples: ['0.22759183'] }),
  }),
})

export const getSapiV1SimpleEarnLockedSubscriptionPreviewHandler = defineHandler({
  query: z.object({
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
  response: z.array(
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
})

export const getSapiV1SimpleEarnLockedSetRedeemOptionHandler = defineHandler({
  query: z.object({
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
  response: z.object({ success: z.boolean().meta({ examples: [true] }) }),
})

export const getSapiV1SimpleEarnFlexibleHistoryRateHistoryHandler = defineHandler({
  query: z.object({
    productId: z.string(),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    current: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const getSapiV1SimpleEarnFlexibleHistoryCollateralRecordHandler = defineHandler({
  query: z.object({
    productId: z.string().exactOptional(),
    startTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    endTime: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    current: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [1] })
      .exactOptional(),
    size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const getSapiV1DciProductListHandler = defineHandler({
  query: z.object({
    optionType: z.enum(['CALL', 'PUT']),
    exercisedCoin: z.string(),
    investCoin: z.string(),
    pageSize: z.string().exactOptional(),
    pageIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
        autoCompoundPlanList: z.array(z.string()).meta({ examples: [['STANDARD', 'ADVANCE']] }),
      }),
    ),
  }),
})

export const postSapiV1DciProductSubscribeHandler = defineHandler({
  query: z.object({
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
  response: z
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
})

export const getSapiV1DciProductPositionsHandler = defineHandler({
  query: z.object({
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
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  response: z.object({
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
})

export const getSapiV1DciProductAccountsHandler = defineHandler({
  query: z.object({
    recvWindow: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [5000] })
      .exactOptional(),
    timestamp: z.coerce.bigint().pipe(z.int64()),
    signature: z.string(),
  }),
  response: z.object({
    totalAmountInBTC: z
      .string()
      .meta({ description: 'Total BTC amounts in Dual Investment', examples: ['0.01067982'] }),
    totalAmountInUSDT: z
      .string()
      .meta({
        description: 'Total USDT equivalents in BTC in Dual Investment',
        examples: ['77.13289230'],
      }),
  }),
})

export const postSapiV1DciProductAutoCompoundEditStatusHandler = defineHandler({
  query: z.object({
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
  response: z.object({
    positionId: z.string().meta({ examples: [123456789] }),
    autoCompoundPlan: z
      .string()
      .meta({ description: 'NONE, STANDARD, ADVANCED', examples: ['ADVANCED'] }),
  }),
})
