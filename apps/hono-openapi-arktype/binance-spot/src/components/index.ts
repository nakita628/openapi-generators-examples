import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AccountSchema = type({
  makerCommission: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  takerCommission: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  buyerCommission: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  sellerCommission: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  commissionRates: type({ maker: 'string', taker: 'string', buyer: 'string', seller: 'string' }),
  canTrade: 'boolean',
  canWithdraw: 'boolean',
  canDeposit: 'boolean',
  brokered: 'boolean',
  requireSelfTradePrevention: 'boolean',
  preventSor: 'boolean',
  updateTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  accountType: 'string',
  balances: type(type({ asset: 'string', free: 'string', locked: 'string' })).array(),
  permissions: 'string[]',
  uid: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'account' })

export type Account = typeof AccountSchema.infer

export const OrderSchema = type({
  symbol: 'string',
  origClientOrderId: 'string',
  orderId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  orderListId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unless OCO, value will be -1'),
  clientOrderId: 'string',
  transactTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
}).configure({ ref: 'order' })

export type Order = typeof OrderSchema.infer

export const OcoOrderSchema = type({
  orderListId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  symbol: 'string',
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
      origClientOrderId: 'string',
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
      price: 'string',
      origQty: 'string',
      executedQty: 'string',
      cummulativeQuoteQty: 'string',
      status: 'string',
      timeInForce: 'string',
      type: 'string',
      side: 'string',
      stopPrice: 'string',
      selfTradePreventionMode: 'string',
      transactTime: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  ).array(),
}).configure({ ref: 'ocoOrder' })

export type OcoOrder = typeof OcoOrderSchema.infer

export const MarginOcoOrderSchema = type({
  orderListId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
      origClientOrderId: 'string',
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
}).configure({ ref: 'marginOcoOrder' })

export type MarginOcoOrder = typeof MarginOcoOrderSchema.infer

export const OrderDetailsSchema = type({
  symbol: 'string',
  orderId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  orderListId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unless OCO, value will be -1'),
  clientOrderId: 'string',
  price: 'string',
  origQty: 'string',
  executedQty: 'string',
  cummulativeQuoteQty: 'string',
  status: 'string',
  timeInForce: 'string',
  type: 'string',
  side: 'string',
  stopPrice: 'string',
  icebergQty: 'string',
  time: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  updateTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  isWorking: 'boolean',
  workingTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  origQuoteOrderQty: 'string',
  selfTradePreventionMode: 'string',
  'preventedMatchId?': 'number.integer',
  'preventedQuantity?': 'string',
}).configure({ ref: 'orderDetails' })

export type OrderDetails = typeof OrderDetailsSchema.infer

export const OrderResponseAckSchema = type({
  symbol: 'string',
  orderId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  orderListId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  clientOrderId: 'string',
  transactTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'orderResponseAck' })

export type OrderResponseAck = typeof OrderResponseAckSchema.infer

export const OrderResponseResultSchema = type({
  symbol: 'string',
  orderId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  orderListId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  clientOrderId: 'string',
  transactTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  price: 'string',
  origQty: 'string',
  executedQty: 'string',
  cummulativeQuoteQty: 'string',
  status: 'string',
  timeInForce: 'string',
  type: 'string',
  side: 'string',
  'strategyId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'strategyType?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  workingTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  selfTradePreventionMode: 'string',
}).configure({ ref: 'orderResponseResult' })

export type OrderResponseResult = typeof OrderResponseResultSchema.infer

export const OrderResponseFullSchema = type({
  symbol: 'string',
  orderId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  orderListId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  clientOrderId: 'string',
  transactTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  price: 'string',
  origQty: 'string',
  executedQty: 'string',
  cummulativeQuoteQty: 'string',
  status: 'string',
  timeInForce: 'string',
  type: 'string',
  side: 'string',
  'strategyId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'strategyType?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  workingTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  selfTradePreventionMode: 'string',
  fills: type(
    type({ price: 'string', qty: 'string', commission: 'string', commissionAsset: 'string' }),
  ).array(),
}).configure({ ref: 'orderResponseFull' })

export type OrderResponseFull = typeof OrderResponseFullSchema.infer

export const MarginOrderSchema = type({
  symbol: 'string',
  orderId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  origClientOrderId: 'string',
  clientOrderId: 'string',
  price: 'string',
  origQty: 'string',
  executedQty: 'string',
  cummulativeQuoteQty: 'string',
  status: 'string',
  timeInForce: 'string',
  type: 'string',
  side: 'string',
}).configure({ ref: 'marginOrder' })

export type MarginOrder = typeof MarginOrderSchema.infer

export const MarginOrderDetailSchema = type({
  clientOrderId: 'string',
  cummulativeQuoteQty: 'string',
  executedQty: 'string',
  icebergQty: 'string',
  isWorking: 'boolean',
  orderId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  origQty: 'string',
  price: 'string',
  side: 'string',
  status: 'string',
  stopPrice: 'string',
  symbol: 'string',
  isIsolated: 'boolean',
  time: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  timeInForce: 'string',
  type: 'string',
  updateTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  selfTradePreventionMode: 'string',
}).configure({ ref: 'marginOrderDetail' })

export type MarginOrderDetail = typeof MarginOrderDetailSchema.infer

export const CanceledMarginOrderDetailSchema = type({
  symbol: 'string',
  isIsolated: 'boolean',
  origClientOrderId: 'string',
  orderId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  orderListId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  clientOrderId: 'string',
  price: 'string',
  origQty: 'string',
  executedQty: 'string',
  cummulativeQuoteQty: 'string',
  status: 'string',
  timeInForce: 'string',
  type: 'string',
  side: 'string',
}).configure({ ref: 'canceledMarginOrderDetail' })

export type CanceledMarginOrderDetail = typeof CanceledMarginOrderDetailSchema.infer

export const MarginOrderResponseAckSchema = type({
  symbol: 'string',
  orderId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  clientOrderId: 'string',
  isIsolated: 'boolean',
  transactTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'marginOrderResponseAck' })

export type MarginOrderResponseAck = typeof MarginOrderResponseAckSchema.infer

export const MarginOrderResponseResultSchema = type({
  symbol: 'string',
  orderId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  clientOrderId: 'string',
  transactTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  price: 'string',
  origQty: 'string',
  executedQty: 'string',
  cummulativeQuoteQty: 'string',
  status: 'string',
  timeInForce: 'string',
  type: 'string',
  isIsolated: 'boolean',
  side: 'string',
}).configure({ ref: 'marginOrderResponseResult' })

export type MarginOrderResponseResult = typeof MarginOrderResponseResultSchema.infer

export const MarginOrderResponseFullSchema = type({
  symbol: 'string',
  orderId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  clientOrderId: 'string',
  transactTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  price: 'string',
  origQty: 'string',
  executedQty: 'string',
  cummulativeQuoteQty: 'string',
  status: 'string',
  timeInForce: 'string',
  type: 'string',
  side: 'string',
  marginBuyBorrowAmount: type('number').describe('will not return if no margin trade happens'),
  marginBuyBorrowAsset: type('string').describe('will not return if no margin trade happens'),
  isIsolated: 'boolean',
  fills: type(
    type({ price: 'string', qty: 'string', commission: 'string', commissionAsset: 'string' }),
  ).array(),
}).configure({ ref: 'marginOrderResponseFull' })

export type MarginOrderResponseFull = typeof MarginOrderResponseFullSchema.infer

export const MarginTradeSchema = type({
  commission: 'string',
  commissionAsset: 'string',
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  isBestMatch: 'boolean',
  isBuyer: 'boolean',
  isMaker: 'boolean',
  orderId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  price: 'string',
  qty: 'string',
  symbol: 'string',
  isIsolated: 'boolean',
  time: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'marginTrade' })

export type MarginTrade = typeof MarginTradeSchema.infer

export const MarginTransferDetailsSchema = type({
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
      'type?': 'string',
      transFrom: 'string',
      transTo: 'string',
    }),
  ).array(),
  total: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'marginTransferDetails' })

export type MarginTransferDetails = typeof MarginTransferDetailsSchema.infer

export const IsolatedMarginAccountInfoSchema = type({
  assets: type(
    type({
      baseAsset: type({
        asset: 'string',
        borrowEnabled: 'boolean',
        borrowed: 'string',
        free: 'string',
        interest: 'string',
        locked: 'string',
        netAsset: 'string',
        netAssetOfBtc: 'string',
        repayEnabled: 'boolean',
        totalAsset: 'string',
      }),
      quoteAsset: type({
        asset: 'string',
        borrowEnabled: 'boolean',
        borrowed: 'string',
        free: 'string',
        interest: 'string',
        locked: 'string',
        netAsset: 'string',
        netAssetOfBtc: 'string',
        repayEnabled: 'boolean',
        totalAsset: 'string',
      }),
      symbol: 'string',
      isolatedCreated: 'boolean',
      enabled: type('boolean').describe('true-enabled, false-disabled'),
      marginLevel: 'string',
      marginLevelStatus: type('string').describe(
        '"EXCESSIVE", "NORMAL", "MARGIN_CALL", "PRE_LIQUIDATION", "FORCE_LIQUIDATION"',
      ),
      marginRatio: 'string',
      indexPrice: 'string',
      liquidatePrice: 'string',
      liquidateRate: 'string',
      tradeEnabled: 'boolean',
    }),
  ).array(),
  totalAssetOfBtc: 'string',
  totalLiabilityOfBtc: 'string',
  totalNetAssetOfBtc: 'string',
}).configure({ ref: 'isolatedMarginAccountInfo' })

export type IsolatedMarginAccountInfo = typeof IsolatedMarginAccountInfoSchema.infer

export const BookTickerSchema = type({
  symbol: 'string',
  bidPrice: 'string',
  bidQty: 'string',
  askPrice: 'string',
  askQty: 'string',
}).configure({ ref: 'bookTicker' })

export type BookTicker = typeof BookTickerSchema.infer

export const BookTickerListSchema = type(BookTickerSchema)
  .array()
  .configure({ ref: 'bookTickerList' })

export type BookTickerList = typeof BookTickerListSchema.infer

export const PriceTickerSchema = type({ symbol: 'string', price: 'string' }).configure({
  ref: 'priceTicker',
})

export type PriceTicker = typeof PriceTickerSchema.infer

export const PriceTickerListSchema = type(PriceTickerSchema)
  .array()
  .configure({ ref: 'priceTickerList' })

export type PriceTickerList = typeof PriceTickerListSchema.infer

export const RepaymentInfoSchema = type({
  loanCoin: 'string',
  remainingPrincipal: 'string',
  remainingInterest: 'string',
  collateralCoin: 'string',
  remainingCollateral: 'string',
  currentLTV: 'string',
  repayStatus: 'string',
}).configure({ ref: 'repaymentInfo' })

export type RepaymentInfo = typeof RepaymentInfoSchema.infer

export const RepaymentInfo2Schema = type({
  loanCoin: 'string',
  collateralCoin: 'string',
  repayStatus: 'string',
}).configure({ ref: 'repaymentInfo2' })

export type RepaymentInfo2 = typeof RepaymentInfo2Schema.infer

export const TickerSchema = type({
  symbol: 'string',
  priceChange: 'string',
  priceChangePercent: 'string',
  prevClosePrice: 'string',
  lastPrice: 'string',
  bidPrice: 'string',
  bidQty: 'string',
  askPrice: 'string',
  askQty: 'string',
  openPrice: 'string',
  highPrice: 'string',
  lowPrice: 'string',
  volume: 'string',
  quoteVolume: 'string',
  openTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  closeTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  firstId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  lastId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'ticker' })

export type Ticker = typeof TickerSchema.infer

export const TickerListSchema = type(TickerSchema).array().configure({ ref: 'tickerList' })

export type TickerList = typeof TickerListSchema.infer

export const DayTickerSchema = type({
  symbol: 'string',
  priceChange: type('string').describe('Absolute price change'),
  priceChangePercent: type('string').describe('Relative price change in percent'),
  weightedAvgPrice: type('string').describe('quoteVolume / volume'),
  openPrice: 'string',
  highPrice: 'string',
  lowPrice: 'string',
  lastPrice: 'string',
  volume: type('string').describe('Volume in base asset'),
  quoteVolume: type('string').describe('Volume in quote asset'),
  openTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  closeTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  firstId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Trade ID of the first trade in the interval'),
  lastId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Trade ID of the last trade in the interval'),
  count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of trades in the interval'),
}).configure({ ref: 'dayTicker' })

export type DayTicker = typeof DayTickerSchema.infer

export const DayTickerListSchema = type(DayTickerSchema).array().configure({ ref: 'dayTickerList' })

export type DayTickerList = typeof DayTickerListSchema.infer

export const MyTradeSchema = type({
  symbol: 'string',
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Trade id'),
  orderId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  orderListId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  price: type('string').describe('Price'),
  qty: type('string').describe('Amount of base asset'),
  quoteQty: type('string').describe('Amount of quote asset'),
  commission: 'string',
  commissionAsset: 'string',
  time: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Trade timestamp'),
  isBuyer: 'boolean',
  isMaker: 'boolean',
  isBestMatch: 'boolean',
}).configure({ ref: 'myTrade' })

export type MyTrade = typeof MyTradeSchema.infer

export const TransactionSchema = type({
  tranId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('transaction id'),
}).configure({ ref: 'transaction' })

export type Transaction = typeof TransactionSchema.infer

export const TradeSchema = type({
  id: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('trade id'),
  price: type('string').describe('price'),
  qty: type('string').describe('amount of base asset'),
  quoteQty: type('string').describe('amount of quote asset'),
  time: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Trade executed timestamp, as same as `T` in the stream'),
  isBuyerMaker: 'boolean',
  isBestMatch: 'boolean',
}).configure({ ref: 'trade' })

export type Trade = typeof TradeSchema.infer

export const AggTradeSchema = type({
  a: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Aggregate tradeId'),
  p: type('string').describe('Price'),
  q: type('string').describe('Quantity'),
  f: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('First tradeId'),
  l: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Last tradeId'),
  T: type('boolean').describe('Timestamp'),
  m: type('boolean').describe('Was the buyer the maker?'),
  M: type('boolean').describe('Was the trade the best price match?'),
}).configure({ ref: 'aggTrade' })

export type AggTrade = typeof AggTradeSchema.infer

export const BnbBurnStatusSchema = type({
  spotBNBBurn: 'boolean',
  interestBNBBurn: 'boolean',
}).configure({ ref: 'bnbBurnStatus' })

export type BnbBurnStatus = typeof BnbBurnStatusSchema.infer

export const SnapshotSpotSchema = type({
  code: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  msg: 'string',
  snapshotVos: type(
    type({
      data: type({
        balances: type(type({ asset: 'string', free: 'string', locked: 'string' })).array(),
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
}).configure({ ref: 'snapshotSpot' })

export type SnapshotSpot = typeof SnapshotSpotSchema.infer

export const SnapshotMarginSchema = type({
  code: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  msg: 'string',
  snapshotVos: type(
    type({
      data: type({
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
}).configure({ ref: 'snapshotMargin' })

export type SnapshotMargin = typeof SnapshotMarginSchema.infer

export const SnapshotFuturesSchema = type({
  code: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  msg: 'string',
  snapshotVos: type(
    type({
      data: type({
        assets: type(
          type({ asset: 'string', marginBalance: 'string', walletBalance: 'string' }),
        ).array(),
        position: type(
          type({
            entryPrice: 'string',
            markPrice: 'string',
            positionAmt: 'string',
            symbol: 'string',
            unRealizedProfit: 'string',
          }),
        ).array(),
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
}).configure({ ref: 'snapshotFutures' })

export type SnapshotFutures = typeof SnapshotFuturesSchema.infer

export const SubAccountUSDTFuturesDetailsSchema = type({
  futureAccountResp: type({
    email: 'string',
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
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }),
}).configure({ ref: 'subAccountUSDTFuturesDetails' })

export type SubAccountUSDTFuturesDetails = typeof SubAccountUSDTFuturesDetailsSchema.infer

export const SubAccountCOINFuturesDetailsSchema = type({
  email: 'string',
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
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  updateTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).configure({ ref: 'subAccountCOINFuturesDetails' })

export type SubAccountCOINFuturesDetails = typeof SubAccountCOINFuturesDetailsSchema.infer

export const SubAccountUSDTFuturesSummarySchema = type({
  futureAccountSummaryResp: type({
    totalInitialMargin: 'string',
    totalMaintenanceMargin: 'string',
    totalMarginBalance: 'string',
    totalOpenOrderInitialMargin: 'string',
    totalPositionInitialMargin: 'string',
    totalUnrealizedProfit: 'string',
    totalWalletBalance: 'string',
    asset: type('string').describe('The sum of BUSD and USDT'),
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
        asset: type('string').describe('The sum of BUSD and USDT'),
      }),
    ).array(),
  }),
}).configure({ ref: 'subAccountUSDTFuturesSummary' })

export type SubAccountUSDTFuturesSummary = typeof SubAccountUSDTFuturesSummarySchema.infer

export const SubAccountCOINFuturesSummarySchema = type({
  deliveryAccountSummaryResp: type({
    totalMarginBalanceOfBTC: 'string',
    totalUnrealizedProfitOfBTC: 'string',
    totalWalletBalanceOfBTC: 'string',
    asset: 'string',
    subAccountList: type(
      type({
        email: 'string',
        totalMarginBalance: 'string',
        totalUnrealizedProfit: 'string',
        totalWalletBalance: 'string',
        asset: 'string',
      }),
    ).array(),
  }),
}).configure({ ref: 'subAccountCOINFuturesSummary' })

export type SubAccountCOINFuturesSummary = typeof SubAccountCOINFuturesSummarySchema.infer

export const SubAccountUSDTFuturesPositionRiskSchema = type({
  futurePositionRiskVos: type(
    type({
      entryPrice: 'string',
      leverage: type('string').describe('current initial leverage'),
      maxNotional: type('string').describe('notional value limit of current initial leverage'),
      liquidationPrice: 'string',
      markPrice: 'string',
      positionAmount: 'string',
      symbol: 'string',
      unrealizedProfit: 'string',
    }),
  ).array(),
}).configure({ ref: 'subAccountUSDTFuturesPositionRisk' })

export type SubAccountUSDTFuturesPositionRisk = typeof SubAccountUSDTFuturesPositionRiskSchema.infer

export const SubAccountCOINFuturesPositionRiskSchema = type({
  deliveryPositionRiskVos: type(
    type({
      entryPrice: 'string',
      markPrice: 'string',
      leverage: 'string',
      isolated: 'string',
      isolatedWallet: 'string',
      isolatedMargin: 'string',
      isAutoAddMargin: 'string',
      positionSide: 'string',
      positionAmount: 'string',
      symbol: 'string',
      unrealizedProfit: 'string',
    }),
  ).array(),
}).configure({ ref: 'subAccountCOINFuturesPositionRisk' })

export type SubAccountCOINFuturesPositionRisk = typeof SubAccountCOINFuturesPositionRiskSchema.infer

export const ErrorSchema = type({
  code: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Error code'),
  msg: type('string').describe('Error message'),
}).configure({ ref: 'error' })

export type Error = typeof ErrorSchema.infer

export const GetCrossMargingTransferHistoryTypeParamsSchema = resolver(
  type("'ROLL_IN' | 'ROLL_OUT'"),
)
export const SpotBNBBurnParamsSchema = resolver(type("'true' | 'false'"))
export const InterestBNBBurnParamsSchema = resolver(type("'true' | 'false'"))
export const DepositHistoryParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
)
export const WithdrawHistoryParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 6',
    ),
)
export const QueryConvertTransferParamsSchema = resolver(type("'MAIN' | 'CARD'"))
export const QuerySubAccountListParamsSchema = resolver(type("'true' | 'false'"))
export const AssetParamsSchema = resolver(type('string'))
export const AmountParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const CurrentParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
)
export const OptionalCoinParamsSchema = resolver(type('string'))
export const CoinParamsSchema = resolver(type('string'))
export const SideParamsSchema = resolver(type("'SELL' | 'BUY'"))
export const OptionalSideParamsSchema = resolver(type("'SELL' | 'BUY'"))
export const PositionSideParamsSchema = resolver(type("'BOTH' | 'LONG' | 'SHORT'"))
export const SizeParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
)
export const SymbolParamsSchema = resolver(type('string'))
export const OptionalSymbolParamsSchema = resolver(type('string'))
export const OptionalAssetParamsSchema = resolver(type('string'))
export const LimitParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
)
export const Limit50ParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
)
export const ListenKeyParamsSchema = resolver(type('string'))
export const FromIdParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
)
export const OffsetParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
)
export const OrderIdParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
)
export const OrderListIdParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
)
export const OrigClientOrderIdParamsSchema = resolver(type('string'))
export const ListClientOrderIdParamsSchema = resolver(type('string'))
export const NewClientOrderIdParamsSchema = resolver(type('string'))
export const StrategyIdParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
)
export const StrategyTypeParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
)
export const NewOrderRespTypeParamsSchema = resolver(type("'ACK' | 'RESULT' | 'FULL'"))
export const SelfTradePreventionModeParamsSchema = resolver(
  type("'EXPIRE_TAKER' | 'EXPIRE_MAKER' | 'EXPIRE_BOTH' | 'NONE'"),
)
export const OcoNewOrderRespTypeParamsSchema = resolver(type("'ACK' | 'RESULT' | 'FULL'"))
export const StartTimeParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
)
export const EndTimeParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
)
export const StartTimeReqParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
)
export const EndTimeReqParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
)
export const CollateralCoinReqParamsSchema = resolver(type('string'))
export const CollateralCoinParamsSchema = resolver(type('string'))
export const CollateralAmountParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
        ? Number(data)
        : Number.NaN
      return Number.isFinite(value) ? value : ctx.error('a number')
    })
    .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
)
export const LoanCoinReqParamsSchema = resolver(type('string'))
export const LoanCoinParamsSchema = resolver(type('string'))
export const LoanAmountParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
        ? Number(data)
        : Number.NaN
      return Number.isFinite(value) ? value : ctx.error('a number')
    })
    .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
)
export const PriceParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const OptionalPriceParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const QuantityParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const OptionalQuantityParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const RecvWindowParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
)
export const TimestampParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
)
export const TimeInForceParamsSchema = resolver(type("'GTC' | 'IOC' | 'FOK'"))
export const TypeParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
)
export const OrderTypeParamsSchema = resolver(
  type(
    "'LIMIT' | 'MARKET' | 'STOP_LOSS' | 'STOP_LOSS_LIMIT' | 'TAKE_PROFIT' | 'TAKE_PROFIT_LIMIT' | 'LIMIT_MAKER'",
  ),
)
export const UnivTransferTypeParamsSchema = resolver(
  type.enumerated(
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
)
export const SignatureParamsSchema = resolver(type('string'))
export const StopPriceParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const IsIsolatedMarginParamsSchema = resolver(type("'TRUE' | 'FALSE'"))
export const TransFromParamsSchema = resolver(type("'SPOT' | 'ISOLATED_MARGIN'"))
export const OptionalTransFromParamsSchema = resolver(type("'SPOT' | 'ISOLATED_MARGIN'"))
export const TransToParamsSchema = resolver(type("'SPOT' | 'ISOLATED_MARGIN'"))
export const OptionalTransToParamsSchema = resolver(type("'SPOT' | 'ISOLATED_MARGIN'"))
export const SymbolsParamsSchema = resolver(type('string'))
export const ArraySymbolsParamsSchema = resolver(type('string'))
export const TickerTypeParamsSchema = resolver(type("'FULL' | 'MINI'"))
export const PermissionsParamsSchema = resolver(type('string'))
export const TransactionTypeParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 1',
    ),
)
export const BeginTimeParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
)
export const PageParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
)
export const RowsParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
)
export const QuoteOrderQtyParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const IcebergQtyParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const FlexibleProductStatusParamsSchema = resolver(
  type("'ALL' | 'SUBSCRIBABLE' | 'UNSUBSCRIBABLE'"),
)
export const OptionalFlexibleProductStatusParamsSchema = resolver(
  type("'ALL' | 'SUBSCRIBABLE' | 'UNSUBSCRIBABLE'"),
)
export const OptionalFixedAndActivityProductStatusParamsSchema = resolver(
  type("'ALL' | 'SUBSCRIBABLE' | 'UNSUBSCRIBABLE'"),
)
export const FeaturedParamsSchema = resolver(type("'ALL' | 'TRUE'"))
export const FlexibleProductIdParamsSchema = resolver(type('string'))
export const FixedAndActivityProjectIdParamsSchema = resolver(type('string'))
export const FlexibleProductTypeParamsSchema = resolver(type("'FAST' | 'NORMAL'"))
export const FixedAndActivityProductTypeParamsSchema = resolver(
  type("'ACTIVITY' | 'CUSTOMIZED_FIXED'"),
)
export const SortByParamsSchema = resolver(
  type("'START_TIME' | 'LOT_SIZE' | 'INTEREST_RATE' | 'DURATION'"),
)
export const IsSortAscParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const ProjectIdParamsSchema = resolver(type('string'))
export const LotParamsSchema = resolver(type('string'))
export const NeedBtcValuationParamsSchema = resolver(type("'true' | 'false'"))
export const LendingTypeParamsSchema = resolver(type("'DAILY' | 'ACTIVITY' | 'CUSTOMIZED_FIXED'"))
export const OptionalPositionIdParamsSchema = resolver(type('string'))
export const PositionIdParamsSchema = resolver(type('string'))
export const PositionStatusParamsSchema = resolver(type("'HOLDING' | 'REDEEMED'"))
export const UserNameParamsSchema = resolver(type('string'))
export const AlgoParamsSchema = resolver(type('string'))
export const PageIndexParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
)
export const SortParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
)
export const SortColumnParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
)
export const WorkerStatusParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
)
export const StartDateParamsSchema = resolver(type('string'))
export const EndDateParamsSchema = resolver(type('string'))
export const PageSizeParamsSchema = resolver(type('string'))
export const SmallPageSizeParamsSchema = resolver(type('string'))
export const ConfigIdParamsSchema = resolver(type('string'))
export const ToPoolUserParamsSchema = resolver(type('string'))
export const HashRateParamsSchema = resolver(type('string'))
export const WorkerNameParamsSchema = resolver(type('string'))
export const BlvtTokenNameParamsSchema = resolver(type('string'))
export const OptionalBlvtTokenNameParamsSchema = resolver(type('string'))
export const PoolIdParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
)
export const OptionalPoolIdParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
)
export const QuoteAssetParamsSchema = resolver(type('string'))
export const BaseAssetParamsSchema = resolver(type('string'))
export const QuoteQtyParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const SubAccountEmailParamsSchema = resolver(type('string'))
export const OptionalSubAccountEmailParamsSchema = resolver(type('string'))
export const OptionalSubAccountFromEmailParamsSchema = resolver(type('string'))
export const OptionalSubAccountToEmailParamsSchema = resolver(type('string'))
export const SubAccountFromEmailParamsSchema = resolver(type('string'))
export const SubAccountToEmailParamsSchema = resolver(type('string'))
export const FromSymbolParamsSchema = resolver(type('string'))
export const ToSymbolParamsSchema = resolver(type('string'))
export const IsolatedSymbolParamsSchema = resolver(type('string'))
export const ArchivedParamsSchema = resolver(type('string'))
export const SideEffectTypeParamsSchema = resolver(
  type("'NO_SIDE_EFFECT' | 'MARGIN_BUY' | 'AUTO_REPAY'"),
)
export const IntervalParamsSchema = resolver(
  type(
    "'1s' | '1m' | '3m' | '5m' | '15m' | '30m' | '1h' | '2h' | '4h' | '6h' | '8h' | '12h' | '1d' | '3d' | '1w' | '1M'",
  ),
)
export const CrossMarginAccountTransferTypeParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2',
    ),
)
export const LimitClientOrderIdParamsSchema = resolver(type('string'))
export const LimitStrategyIdParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
)
export const LimitStrategyTypeParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
)
export const LimitIcebergQtyParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const StopClientOrderIdParamsSchema = resolver(type('string'))
export const StopStrategyIdParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
)
export const StopStrategyTypeParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
)
export const OcoStopPriceParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const StopLimitPriceParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const StopIcebergQtyParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const StopLimitTimeInForceParamsSchema = resolver(type("'GTC' | 'FOK' | 'IOC'"))
export const SubAccountApiKeyParamsSchema = resolver(type('string'))
export const IpRestrictParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const ThirdPartyParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const ThirdPartyNameParamsSchema = resolver(type('string'))
export const IpAddressParamsSchema = resolver(type('string'))
export const OptionalIpAddressParamsSchema = resolver(type('string'))
export const VipLevelParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
)
export const ClientTranIdParamsSchema = resolver(type('string'))
export const OptionalTrailingDeltaParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const ProductIdParamsSchema = resolver(type('string'))
export const OptionalIsIsolatedParamsSchema = resolver(type('string'))
export const EmailParamsSchema = resolver(type('string'))
export const PreventedMatchIdParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
)
export const CancelRestrictionsParamsSchema = resolver(type("'ONLY_NEW' | 'ONLY_PARTIALLY_FILLED'"))
export const NetworkParamsSchema = resolver(type('string'))
export const TargetAssetParamsSchema = resolver(type('string'))
export const AutoRepayParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const AutoCompoundPlanParamsSchema = resolver(type("'NONE' | 'STANDARD' | 'ADVANCE'"))
export const WorkingTypeParamsSchema = resolver(type("'LIMIT' | 'LIMIT_MAKER'"))
export const WorkingSideParamsSchema = resolver(type("'BUY' | 'SELL'"))
export const WorkingClientOrderIdParamsSchema = resolver(type('string'))
export const WorkingPriceParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const WorkingQuantityParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const WorkingIcebergQtyParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const WorkingTimeInForceParamsSchema = resolver(type("'GTC' | 'IOC' | 'FOK'"))
export const PendingTypeParamsSchema = resolver(
  type(
    "'LIMIT' | 'MARKET' | 'STOP_LOSS' | 'STOP_LOSS_LIMIT' | 'TAKE_PROFIT' | 'TAKE_PROFIT_LIMIT' | 'LIMIT_MAKER'",
  ),
)
export const PendingSideParamsSchema = resolver(type("'BUY' | 'SELL'"))
export const PendingClientOrderIdParamsSchema = resolver(type('string'))
export const PendingPriceParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const PendingStopPriceParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const PendingTrailingDeltaParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const PendingQuantityParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const PendingIcebergQtyParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const PendingTimeInForceParamsSchema = resolver(type("'GTC' | 'IOC' | 'FOK'"))
export const PendingAboveTypeParamsSchema = resolver(
  type("'LIMIT_MAKER' | 'STOP_LOSS' | 'STOP_LOSS_LIMIT'"),
)
export const PendingAboveClientOrderIdParamsSchema = resolver(type('string'))
export const PendingAbovePriceParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const PendingAboveStopPriceParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const PendingAboveTrailingDeltaParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const PendingAboveIcebergQtyParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const PendingAboveTimeInForceParamsSchema = resolver(type("'GTC' | 'IOC' | 'FOK'"))
export const PendingBelowTypeParamsSchema = resolver(
  type("'LIMIT_MAKER' | 'STOP_LOSS' | 'STOP_LOSS_LIMIT'"),
)
export const PendingBelowClientOrderIdParamsSchema = resolver(type('string'))
export const PendingBelowPriceParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const PendingBelowStopPriceParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const PendingBelowTrailingDeltaParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const PendingBelowIcebergQtyParamsSchema = resolver(
  type('string').pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  }),
)
export const PendingBelowTimeInForceParamsSchema = resolver(type("'GTC' | 'IOC' | 'FOK'"))

export const ApiKeyAuthSecurityScheme = {
  name: 'X-MBX-APIKEY',
  in: 'header',
  description: 'Binance Public API Key',
  type: 'apiKey',
}
