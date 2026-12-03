import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AccountSchema = z
  .object({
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
  .meta({ ref: 'account' })

export type Account = z.infer<typeof AccountSchema>

export const OrderSchema = z
  .object({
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
  .meta({ ref: 'order' })

export type Order = z.infer<typeof OrderSchema>

export const OcoOrderSchema = z
  .object({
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
  .meta({ ref: 'ocoOrder' })

export type OcoOrder = z.infer<typeof OcoOrderSchema>

export const MarginOcoOrderSchema = z
  .object({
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
  .meta({ ref: 'marginOcoOrder' })

export type MarginOcoOrder = z.infer<typeof MarginOcoOrderSchema>

export const OrderDetailsSchema = z
  .object({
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
  .meta({ ref: 'orderDetails' })

export type OrderDetails = z.infer<typeof OrderDetailsSchema>

export const OrderResponseAckSchema = z
  .object({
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
  .meta({ ref: 'orderResponseAck' })

export type OrderResponseAck = z.infer<typeof OrderResponseAckSchema>

export const OrderResponseResultSchema = z
  .object({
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
  .meta({ ref: 'orderResponseResult' })

export type OrderResponseResult = z.infer<typeof OrderResponseResultSchema>

export const OrderResponseFullSchema = z
  .object({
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
  .meta({ ref: 'orderResponseFull' })

export type OrderResponseFull = z.infer<typeof OrderResponseFullSchema>

export const MarginOrderSchema = z
  .object({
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
  .meta({ ref: 'marginOrder' })

export type MarginOrder = z.infer<typeof MarginOrderSchema>

export const MarginOrderDetailSchema = z
  .object({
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
  .meta({ ref: 'marginOrderDetail' })

export type MarginOrderDetail = z.infer<typeof MarginOrderDetailSchema>

export const CanceledMarginOrderDetailSchema = z
  .object({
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
  .meta({ ref: 'canceledMarginOrderDetail' })

export type CanceledMarginOrderDetail = z.infer<typeof CanceledMarginOrderDetailSchema>

export const MarginOrderResponseAckSchema = z
  .object({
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
  .meta({ ref: 'marginOrderResponseAck' })

export type MarginOrderResponseAck = z.infer<typeof MarginOrderResponseAckSchema>

export const MarginOrderResponseResultSchema = z
  .object({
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
  .meta({ ref: 'marginOrderResponseResult' })

export type MarginOrderResponseResult = z.infer<typeof MarginOrderResponseResultSchema>

export const MarginOrderResponseFullSchema = z
  .object({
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
  .meta({ ref: 'marginOrderResponseFull' })

export type MarginOrderResponseFull = z.infer<typeof MarginOrderResponseFullSchema>

export const MarginTradeSchema = z
  .object({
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
  .meta({ ref: 'marginTrade' })

export type MarginTrade = z.infer<typeof MarginTradeSchema>

export const MarginTransferDetailsSchema = z
  .object({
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
  .meta({ ref: 'marginTransferDetails' })

export type MarginTransferDetails = z.infer<typeof MarginTransferDetailsSchema>

export const IsolatedMarginAccountInfoSchema = z
  .object({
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
  .meta({ ref: 'isolatedMarginAccountInfo' })

export type IsolatedMarginAccountInfo = z.infer<typeof IsolatedMarginAccountInfoSchema>

export const BookTickerSchema = z
  .object({
    symbol: z.string().meta({ examples: ['BNBBTC'] }),
    bidPrice: z.string().meta({ examples: ['16.36240000'] }),
    bidQty: z.string().meta({ examples: ['256.78000000'] }),
    askPrice: z.string().meta({ examples: ['16.36450000'] }),
    askQty: z.string().meta({ examples: ['12.56000000'] }),
  })
  .meta({ ref: 'bookTicker' })

export type BookTicker = z.infer<typeof BookTickerSchema>

export const BookTickerListSchema = z.array(BookTickerSchema).meta({ ref: 'bookTickerList' })

export type BookTickerList = z.infer<typeof BookTickerListSchema>

export const PriceTickerSchema = z
  .object({
    symbol: z.string().meta({ examples: ['BNBBTC'] }),
    price: z.string().meta({ examples: ['0.17160000'] }),
  })
  .meta({ ref: 'priceTicker' })

export type PriceTicker = z.infer<typeof PriceTickerSchema>

export const PriceTickerListSchema = z.array(PriceTickerSchema).meta({ ref: 'priceTickerList' })

export type PriceTickerList = z.infer<typeof PriceTickerListSchema>

export const RepaymentInfoSchema = z
  .object({
    loanCoin: z.string().meta({ examples: ['BUSD'] }),
    remainingPrincipal: z.string().meta({ examples: ['100.5'] }),
    remainingInterest: z.string().meta({ examples: ['0'] }),
    collateralCoin: z.string().meta({ examples: ['BNB'] }),
    remainingCollateral: z.string().meta({ examples: ['5.253'] }),
    currentLTV: z.string().meta({ examples: ['0.25'] }),
    repayStatus: z.string().meta({ examples: ['Repaying'] }),
  })
  .meta({ ref: 'repaymentInfo' })

export type RepaymentInfo = z.infer<typeof RepaymentInfoSchema>

export const RepaymentInfo2Schema = z
  .object({
    loanCoin: z.string().meta({ examples: ['BUSD'] }),
    collateralCoin: z.string().meta({ examples: ['BNB'] }),
    repayStatus: z.string().meta({ examples: ['Repaying'] }),
  })
  .meta({ ref: 'repaymentInfo2' })

export type RepaymentInfo2 = z.infer<typeof RepaymentInfo2Schema>

export const TickerSchema = z
  .object({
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
  .meta({ ref: 'ticker' })

export type Ticker = z.infer<typeof TickerSchema>

export const TickerListSchema = z.array(TickerSchema).meta({ ref: 'tickerList' })

export type TickerList = z.infer<typeof TickerListSchema>

export const DayTickerSchema = z
  .object({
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
  .meta({ ref: 'dayTicker' })

export type DayTicker = z.infer<typeof DayTickerSchema>

export const DayTickerListSchema = z.array(DayTickerSchema).meta({ ref: 'dayTickerList' })

export type DayTickerList = z.infer<typeof DayTickerListSchema>

export const MyTradeSchema = z
  .object({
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
  .meta({ ref: 'myTrade' })

export type MyTrade = z.infer<typeof MyTradeSchema>

export const TransactionSchema = z
  .object({
    tranId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'transaction id', examples: [345196462] }),
  })
  .meta({ ref: 'transaction' })

export type Transaction = z.infer<typeof TransactionSchema>

export const TradeSchema = z
  .object({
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
  .meta({ ref: 'trade' })

export type Trade = z.infer<typeof TradeSchema>

export const AggTradeSchema = z
  .object({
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
  .meta({ ref: 'aggTrade' })

export type AggTrade = z.infer<typeof AggTradeSchema>

export const BnbBurnStatusSchema = z
  .object({ spotBNBBurn: z.boolean(), interestBNBBurn: z.boolean().meta({ examples: [false] }) })
  .meta({ ref: 'bnbBurnStatus' })

export type BnbBurnStatus = z.infer<typeof BnbBurnStatusSchema>

export const SnapshotSpotSchema = z
  .object({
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
  .meta({ ref: 'snapshotSpot' })

export type SnapshotSpot = z.infer<typeof SnapshotSpotSchema>

export const SnapshotMarginSchema = z
  .object({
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
  .meta({ ref: 'snapshotMargin' })

export type SnapshotMargin = z.infer<typeof SnapshotMarginSchema>

export const SnapshotFuturesSchema = z
  .object({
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
  .meta({ ref: 'snapshotFutures' })

export type SnapshotFutures = z.infer<typeof SnapshotFuturesSchema>

export const SubAccountUSDTFuturesDetailsSchema = z
  .object({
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
  .meta({ ref: 'subAccountUSDTFuturesDetails' })

export type SubAccountUSDTFuturesDetails = z.infer<typeof SubAccountUSDTFuturesDetailsSchema>

export const SubAccountCOINFuturesDetailsSchema = z
  .object({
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
  .meta({ ref: 'subAccountCOINFuturesDetails' })

export type SubAccountCOINFuturesDetails = z.infer<typeof SubAccountCOINFuturesDetailsSchema>

export const SubAccountUSDTFuturesSummarySchema = z
  .object({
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
  .meta({ ref: 'subAccountUSDTFuturesSummary' })

export type SubAccountUSDTFuturesSummary = z.infer<typeof SubAccountUSDTFuturesSummarySchema>

export const SubAccountCOINFuturesSummarySchema = z
  .object({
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
  .meta({ ref: 'subAccountCOINFuturesSummary' })

export type SubAccountCOINFuturesSummary = z.infer<typeof SubAccountCOINFuturesSummarySchema>

export const SubAccountUSDTFuturesPositionRiskSchema = z
  .object({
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
  .meta({ ref: 'subAccountUSDTFuturesPositionRisk' })

export type SubAccountUSDTFuturesPositionRisk = z.infer<
  typeof SubAccountUSDTFuturesPositionRiskSchema
>

export const SubAccountCOINFuturesPositionRiskSchema = z
  .object({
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
  .meta({ ref: 'subAccountCOINFuturesPositionRisk' })

export type SubAccountCOINFuturesPositionRisk = z.infer<
  typeof SubAccountCOINFuturesPositionRiskSchema
>

export const ErrorSchema = z
  .object({
    code: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Error code' }),
    msg: z.string().meta({ description: 'Error message', examples: ['error message'] }),
  })
  .meta({ ref: 'error' })

export type Error = z.infer<typeof ErrorSchema>

export const GetCrossMargingTransferHistoryTypeParamsSchema = resolver(
  z.enum(['ROLL_IN', 'ROLL_OUT']),
)
export const SpotBNBBurnParamsSchema = resolver(
  z.enum(['true', 'false']).meta({ examples: ['true'] }),
)
export const InterestBNBBurnParamsSchema = resolver(
  z.enum(['true', 'false']).meta({ examples: ['false'] }),
)
export const DepositHistoryParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32(),
  ),
)
export const WithdrawHistoryParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32().min(0).max(6),
  ),
)
export const QueryConvertTransferParamsSchema = resolver(z.enum(['MAIN', 'CARD']))
export const QuerySubAccountListParamsSchema = resolver(z.enum(['true', 'false']))
export const AssetParamsSchema = resolver(z.string().meta({ examples: ['BTC'] }))
export const AmountParamsSchema = resolver(
  z
    .preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    )
    .meta({ examples: ['1.01'] }),
)
export const CurrentParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    )
    .meta({ examples: [1] }),
)
export const OptionalCoinParamsSchema = resolver(z.string().meta({ examples: ['BNB'] }))
export const CoinParamsSchema = resolver(z.string().meta({ examples: ['BNB'] }))
export const SideParamsSchema = resolver(z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }))
export const OptionalSideParamsSchema = resolver(
  z.enum(['SELL', 'BUY']).meta({ examples: ['SELL'] }),
)
export const PositionSideParamsSchema = resolver(
  z.enum(['BOTH', 'LONG', 'SHORT']).meta({ examples: ['BOTH'] }),
)
export const SizeParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    )
    .meta({ examples: [100] }),
)
export const SymbolParamsSchema = resolver(z.string().meta({ examples: ['BNBUSDT'] }))
export const OptionalSymbolParamsSchema = resolver(z.string().meta({ examples: ['BNBUSDT'] }))
export const OptionalAssetParamsSchema = resolver(z.string().meta({ examples: ['BNB'] }))
export const LimitParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    )
    .meta({ examples: [5] }),
)
export const Limit50ParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    )
    .meta({ examples: [50] }),
)
export const ListenKeyParamsSchema = resolver(
  z
    .string()
    .meta({ examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'] }),
)
export const FromIdParamsSchema = resolver(z.coerce.bigint().pipe(z.int64()))
export const OffsetParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32(),
  ),
)
export const OrderIdParamsSchema = resolver(z.coerce.bigint().pipe(z.int64()))
export const OrderListIdParamsSchema = resolver(z.coerce.bigint().pipe(z.int64()))
export const OrigClientOrderIdParamsSchema = resolver(z.string())
export const ListClientOrderIdParamsSchema = resolver(z.string())
export const NewClientOrderIdParamsSchema = resolver(z.string())
export const StrategyIdParamsSchema = resolver(z.coerce.bigint().pipe(z.int64()))
export const StrategyTypeParamsSchema = resolver(z.coerce.bigint().pipe(z.int64()))
export const NewOrderRespTypeParamsSchema = resolver(z.enum(['ACK', 'RESULT', 'FULL']))
export const SelfTradePreventionModeParamsSchema = resolver(
  z
    .enum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'])
    .meta({ examples: ['EXPIRE_TAKER'] }),
)
export const OcoNewOrderRespTypeParamsSchema = resolver(z.enum(['ACK', 'RESULT', 'FULL']))
export const StartTimeParamsSchema = resolver(z.coerce.bigint().pipe(z.int64()))
export const EndTimeParamsSchema = resolver(z.coerce.bigint().pipe(z.int64()))
export const StartTimeReqParamsSchema = resolver(z.coerce.bigint().pipe(z.int64()))
export const EndTimeReqParamsSchema = resolver(z.coerce.bigint().pipe(z.int64()))
export const CollateralCoinReqParamsSchema = resolver(z.string().meta({ examples: ['BNB'] }))
export const CollateralCoinParamsSchema = resolver(z.string().meta({ examples: ['BNB'] }))
export const CollateralAmountParamsSchema = resolver(
  z
    .preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.float32(),
    )
    .meta({ examples: [50.5] }),
)
export const LoanCoinReqParamsSchema = resolver(z.string().meta({ examples: ['BUSD'] }))
export const LoanCoinParamsSchema = resolver(z.string().meta({ examples: ['BUSD'] }))
export const LoanAmountParamsSchema = resolver(
  z
    .preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.float32(),
    )
    .meta({ examples: [100.1] }),
)
export const PriceParamsSchema = resolver(
  z
    .preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    )
    .meta({ examples: [218] }),
)
export const OptionalPriceParamsSchema = resolver(
  z
    .preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    )
    .meta({ examples: [219] }),
)
export const QuantityParamsSchema = resolver(
  z
    .preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    )
    .meta({ examples: [1] }),
)
export const OptionalQuantityParamsSchema = resolver(
  z
    .preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    )
    .meta({ examples: [1] }),
)
export const RecvWindowParamsSchema = resolver(
  z.coerce
    .bigint()
    .pipe(z.int64())
    .meta({ examples: [5000] }),
)
export const TimestampParamsSchema = resolver(z.coerce.bigint().pipe(z.int64()))
export const TimeInForceParamsSchema = resolver(
  z.enum(['GTC', 'IOC', 'FOK']).meta({ examples: ['GTC'] }),
)
export const TypeParamsSchema = resolver(z.coerce.bigint().pipe(z.int64()))
export const OrderTypeParamsSchema = resolver(
  z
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
)
export const UnivTransferTypeParamsSchema = resolver(
  z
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
)
export const SignatureParamsSchema = resolver(z.string())
export const StopPriceParamsSchema = resolver(
  z
    .preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    )
    .meta({ examples: [221.01] }),
)
export const IsIsolatedMarginParamsSchema = resolver(z.enum(['TRUE', 'FALSE']))
export const TransFromParamsSchema = resolver(
  z.enum(['SPOT', 'ISOLATED_MARGIN']).meta({ examples: ['SPOT'] }),
)
export const OptionalTransFromParamsSchema = resolver(
  z.enum(['SPOT', 'ISOLATED_MARGIN']).meta({ examples: ['SPOT'] }),
)
export const TransToParamsSchema = resolver(
  z.enum(['SPOT', 'ISOLATED_MARGIN']).meta({ examples: ['ISOLATED_MARGIN'] }),
)
export const OptionalTransToParamsSchema = resolver(
  z.enum(['SPOT', 'ISOLATED_MARGIN']).meta({ examples: ['ISOLATED_MARGIN'] }),
)
export const SymbolsParamsSchema = resolver(
  z.string().meta({ examples: ['BTCUSDT,BNBUSDT,ADAUSDT'] }),
)
export const ArraySymbolsParamsSchema = resolver(
  z.string().meta({ examples: ['["BTCUSDT","BNBBTC"]'] }),
)
export const TickerTypeParamsSchema = resolver(
  z.enum(['FULL', 'MINI']).meta({ examples: ['FULL'] }),
)
export const PermissionsParamsSchema = resolver(
  z.string().meta({ examples: ["'SPOT' or ['MARGIN','LEVERAGED']"] }),
)
export const TransactionTypeParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32().min(0).max(1),
  ),
)
export const BeginTimeParamsSchema = resolver(
  z.coerce
    .bigint()
    .pipe(z.int64())
    .meta({ examples: [1626144956000] }),
)
export const PageParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    )
    .meta({ examples: [1] }),
)
export const RowsParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    )
    .meta({ examples: [300] }),
)
export const QuoteOrderQtyParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  ),
)
export const IcebergQtyParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  ),
)
export const FlexibleProductStatusParamsSchema = resolver(
  z.enum(['ALL', 'SUBSCRIBABLE', 'UNSUBSCRIBABLE']),
)
export const OptionalFlexibleProductStatusParamsSchema = resolver(
  z.enum(['ALL', 'SUBSCRIBABLE', 'UNSUBSCRIBABLE']),
)
export const OptionalFixedAndActivityProductStatusParamsSchema = resolver(
  z.enum(['ALL', 'SUBSCRIBABLE', 'UNSUBSCRIBABLE']),
)
export const FeaturedParamsSchema = resolver(z.enum(['ALL', 'TRUE']))
export const FlexibleProductIdParamsSchema = resolver(z.string())
export const FixedAndActivityProjectIdParamsSchema = resolver(z.string())
export const FlexibleProductTypeParamsSchema = resolver(z.enum(['FAST', 'NORMAL']))
export const FixedAndActivityProductTypeParamsSchema = resolver(
  z.enum(['ACTIVITY', 'CUSTOMIZED_FIXED']),
)
export const SortByParamsSchema = resolver(
  z.enum(['START_TIME', 'LOT_SIZE', 'INTEREST_RATE', 'DURATION']),
)
export const IsSortAscParamsSchema = resolver(z.stringbool())
export const ProjectIdParamsSchema = resolver(z.string())
export const LotParamsSchema = resolver(z.string())
export const NeedBtcValuationParamsSchema = resolver(z.enum(['true', 'false']))
export const LendingTypeParamsSchema = resolver(z.enum(['DAILY', 'ACTIVITY', 'CUSTOMIZED_FIXED']))
export const OptionalPositionIdParamsSchema = resolver(z.string())
export const PositionIdParamsSchema = resolver(z.string())
export const PositionStatusParamsSchema = resolver(z.enum(['HOLDING', 'REDEEMED']))
export const UserNameParamsSchema = resolver(z.string())
export const AlgoParamsSchema = resolver(z.string())
export const PageIndexParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32(),
  ),
)
export const SortParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32(),
  ),
)
export const SortColumnParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32(),
  ),
)
export const WorkerStatusParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32(),
  ),
)
export const StartDateParamsSchema = resolver(z.string())
export const EndDateParamsSchema = resolver(z.string())
export const PageSizeParamsSchema = resolver(z.string())
export const SmallPageSizeParamsSchema = resolver(z.string())
export const ConfigIdParamsSchema = resolver(z.string())
export const ToPoolUserParamsSchema = resolver(z.string())
export const HashRateParamsSchema = resolver(z.string())
export const WorkerNameParamsSchema = resolver(z.string())
export const BlvtTokenNameParamsSchema = resolver(z.string())
export const OptionalBlvtTokenNameParamsSchema = resolver(z.string())
export const PoolIdParamsSchema = resolver(z.coerce.bigint().pipe(z.int64()))
export const OptionalPoolIdParamsSchema = resolver(z.coerce.bigint().pipe(z.int64()))
export const QuoteAssetParamsSchema = resolver(z.string().meta({ examples: ['USDT'] }))
export const BaseAssetParamsSchema = resolver(z.string().meta({ examples: ['BUSD'] }))
export const QuoteQtyParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  ),
)
export const SubAccountEmailParamsSchema = resolver(z.string())
export const OptionalSubAccountEmailParamsSchema = resolver(z.string())
export const OptionalSubAccountFromEmailParamsSchema = resolver(z.string())
export const OptionalSubAccountToEmailParamsSchema = resolver(z.string())
export const SubAccountFromEmailParamsSchema = resolver(z.string())
export const SubAccountToEmailParamsSchema = resolver(z.string())
export const FromSymbolParamsSchema = resolver(z.string().meta({ examples: ['BNBUSDT'] }))
export const ToSymbolParamsSchema = resolver(z.string().meta({ examples: ['BNBUSDT'] }))
export const IsolatedSymbolParamsSchema = resolver(z.string())
export const ArchivedParamsSchema = resolver(z.string())
export const SideEffectTypeParamsSchema = resolver(
  z.enum(['NO_SIDE_EFFECT', 'MARGIN_BUY', 'AUTO_REPAY']),
)
export const IntervalParamsSchema = resolver(
  z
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
)
export const CrossMarginAccountTransferTypeParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.int32().min(1).max(2),
  ),
)
export const LimitClientOrderIdParamsSchema = resolver(z.string())
export const LimitStrategyIdParamsSchema = resolver(z.coerce.bigint().pipe(z.int64()))
export const LimitStrategyTypeParamsSchema = resolver(z.coerce.bigint().pipe(z.int64()))
export const LimitIcebergQtyParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  ),
)
export const StopClientOrderIdParamsSchema = resolver(z.string())
export const StopStrategyIdParamsSchema = resolver(z.coerce.bigint().pipe(z.int64()))
export const StopStrategyTypeParamsSchema = resolver(z.coerce.bigint().pipe(z.int64()))
export const OcoStopPriceParamsSchema = resolver(
  z
    .preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    )
    .meta({ examples: [220] }),
)
export const StopLimitPriceParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  ),
)
export const StopIcebergQtyParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  ),
)
export const StopLimitTimeInForceParamsSchema = resolver(z.enum(['GTC', 'FOK', 'IOC']))
export const SubAccountApiKeyParamsSchema = resolver(z.string())
export const IpRestrictParamsSchema = resolver(z.stringbool())
export const ThirdPartyParamsSchema = resolver(z.stringbool())
export const ThirdPartyNameParamsSchema = resolver(z.string())
export const IpAddressParamsSchema = resolver(z.string())
export const OptionalIpAddressParamsSchema = resolver(z.string())
export const VipLevelParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    )
    .meta({ examples: [1] }),
)
export const ClientTranIdParamsSchema = resolver(z.string())
export const OptionalTrailingDeltaParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  ),
)
export const ProductIdParamsSchema = resolver(z.string())
export const OptionalIsIsolatedParamsSchema = resolver(z.string())
export const EmailParamsSchema = resolver(z.string())
export const PreventedMatchIdParamsSchema = resolver(
  z.coerce
    .bigint()
    .pipe(z.int64())
    .meta({ examples: [1] }),
)
export const CancelRestrictionsParamsSchema = resolver(
  z.enum(['ONLY_NEW', 'ONLY_PARTIALLY_FILLED']).meta({ examples: ['ONLY_NEW'] }),
)
export const NetworkParamsSchema = resolver(z.string().meta({ examples: ['BTC'] }))
export const TargetAssetParamsSchema = resolver(z.string().meta({ examples: ['BTC'] }))
export const AutoRepayParamsSchema = resolver(z.stringbool().meta({ examples: [true] }))
export const AutoCompoundPlanParamsSchema = resolver(z.enum(['NONE', 'STANDARD', 'ADVANCE']))
export const WorkingTypeParamsSchema = resolver(z.enum(['LIMIT', 'LIMIT_MAKER']))
export const WorkingSideParamsSchema = resolver(z.enum(['BUY', 'SELL']))
export const WorkingClientOrderIdParamsSchema = resolver(z.string())
export const WorkingPriceParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  ),
)
export const WorkingQuantityParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  ),
)
export const WorkingIcebergQtyParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  ),
)
export const WorkingTimeInForceParamsSchema = resolver(z.enum(['GTC', 'IOC', 'FOK']))
export const PendingTypeParamsSchema = resolver(
  z.enum([
    'LIMIT',
    'MARKET',
    'STOP_LOSS',
    'STOP_LOSS_LIMIT',
    'TAKE_PROFIT',
    'TAKE_PROFIT_LIMIT',
    'LIMIT_MAKER',
  ]),
)
export const PendingSideParamsSchema = resolver(z.enum(['BUY', 'SELL']))
export const PendingClientOrderIdParamsSchema = resolver(z.string())
export const PendingPriceParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  ),
)
export const PendingStopPriceParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  ),
)
export const PendingTrailingDeltaParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  ),
)
export const PendingQuantityParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  ),
)
export const PendingIcebergQtyParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  ),
)
export const PendingTimeInForceParamsSchema = resolver(z.enum(['GTC', 'IOC', 'FOK']))
export const PendingAboveTypeParamsSchema = resolver(
  z.enum(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT']),
)
export const PendingAboveClientOrderIdParamsSchema = resolver(z.string())
export const PendingAbovePriceParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  ),
)
export const PendingAboveStopPriceParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  ),
)
export const PendingAboveTrailingDeltaParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  ),
)
export const PendingAboveIcebergQtyParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  ),
)
export const PendingAboveTimeInForceParamsSchema = resolver(z.enum(['GTC', 'IOC', 'FOK']))
export const PendingBelowTypeParamsSchema = resolver(
  z.enum(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT']),
)
export const PendingBelowClientOrderIdParamsSchema = resolver(z.string())
export const PendingBelowPriceParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  ),
)
export const PendingBelowStopPriceParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  ),
)
export const PendingBelowTrailingDeltaParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  ),
)
export const PendingBelowIcebergQtyParamsSchema = resolver(
  z.preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  ),
)
export const PendingBelowTimeInForceParamsSchema = resolver(z.enum(['GTC', 'IOC', 'FOK']))

export const ApiKeyAuthSecurityScheme = {
  name: 'X-MBX-APIKEY',
  in: 'header',
  description: 'Binance Public API Key',
  type: 'apiKey',
}
