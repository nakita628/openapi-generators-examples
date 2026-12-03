import { type } from 'arktype'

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

export type IsolatedMarginAccountInfo = typeof IsolatedMarginAccountInfoSchema.infer

export const BookTickerSchema = type({
  symbol: 'string',
  bidPrice: 'string',
  bidQty: 'string',
  askPrice: 'string',
  askQty: 'string',
})

export type BookTicker = typeof BookTickerSchema.infer

export const BookTickerListSchema = type(BookTickerSchema).array()

export type BookTickerList = typeof BookTickerListSchema.infer

export const PriceTickerSchema = type({ symbol: 'string', price: 'string' })

export type PriceTicker = typeof PriceTickerSchema.infer

export const PriceTickerListSchema = type(PriceTickerSchema).array()

export type PriceTickerList = typeof PriceTickerListSchema.infer

export const RepaymentInfoSchema = type({
  loanCoin: 'string',
  remainingPrincipal: 'string',
  remainingInterest: 'string',
  collateralCoin: 'string',
  remainingCollateral: 'string',
  currentLTV: 'string',
  repayStatus: 'string',
})

export type RepaymentInfo = typeof RepaymentInfoSchema.infer

export const RepaymentInfo2Schema = type({
  loanCoin: 'string',
  collateralCoin: 'string',
  repayStatus: 'string',
})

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
})

export type Ticker = typeof TickerSchema.infer

export const TickerListSchema = type(TickerSchema).array()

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
})

export type DayTicker = typeof DayTickerSchema.infer

export const DayTickerListSchema = type(DayTickerSchema).array()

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
})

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
})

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
})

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
})

export type AggTrade = typeof AggTradeSchema.infer

export const BnbBurnStatusSchema = type({ spotBNBBurn: 'boolean', interestBNBBurn: 'boolean' })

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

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
})

export type Error = typeof ErrorSchema.infer

export const GetCrossMargingTransferHistoryTypeParamsSchema = type("'ROLL_IN' | 'ROLL_OUT'")
export const SpotBNBBurnParamsSchema = type("'true' | 'false'")
export const InterestBNBBurnParamsSchema = type("'true' | 'false'")
export const DepositHistoryParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
export const WithdrawHistoryParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 6',
  )
export const QueryConvertTransferParamsSchema = type("'MAIN' | 'CARD'")
export const QuerySubAccountListParamsSchema = type("'true' | 'false'")
export const AssetParamsSchema = type('string')
export const AmountParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const CurrentParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
export const OptionalCoinParamsSchema = type('string')
export const CoinParamsSchema = type('string')
export const SideParamsSchema = type("'SELL' | 'BUY'")
export const OptionalSideParamsSchema = type("'SELL' | 'BUY'")
export const PositionSideParamsSchema = type("'BOTH' | 'LONG' | 'SHORT'")
export const SizeParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
export const SymbolParamsSchema = type('string')
export const OptionalSymbolParamsSchema = type('string')
export const OptionalAssetParamsSchema = type('string')
export const LimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
export const Limit50ParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
export const ListenKeyParamsSchema = type('string')
export const FromIdParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
export const OffsetParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
export const OrderIdParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
export const OrderListIdParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
export const OrigClientOrderIdParamsSchema = type('string')
export const ListClientOrderIdParamsSchema = type('string')
export const NewClientOrderIdParamsSchema = type('string')
export const StrategyIdParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
export const StrategyTypeParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
export const NewOrderRespTypeParamsSchema = type("'ACK' | 'RESULT' | 'FULL'")
export const SelfTradePreventionModeParamsSchema = type(
  "'EXPIRE_TAKER' | 'EXPIRE_MAKER' | 'EXPIRE_BOTH' | 'NONE'",
)
export const OcoNewOrderRespTypeParamsSchema = type("'ACK' | 'RESULT' | 'FULL'")
export const StartTimeParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
export const EndTimeParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
export const StartTimeReqParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
export const EndTimeReqParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
export const CollateralCoinReqParamsSchema = type('string')
export const CollateralCoinParamsSchema = type('string')
export const CollateralAmountParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  })
  .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
export const LoanCoinReqParamsSchema = type('string')
export const LoanCoinParamsSchema = type('string')
export const LoanAmountParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  })
  .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
export const PriceParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const OptionalPriceParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const QuantityParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const OptionalQuantityParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const RecvWindowParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
export const TimestampParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
export const TimeInForceParamsSchema = type("'GTC' | 'IOC' | 'FOK'")
export const TypeParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
export const OrderTypeParamsSchema = type(
  "'LIMIT' | 'MARKET' | 'STOP_LOSS' | 'STOP_LOSS_LIMIT' | 'TAKE_PROFIT' | 'TAKE_PROFIT_LIMIT' | 'LIMIT_MAKER'",
)
export const UnivTransferTypeParamsSchema = type.enumerated(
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
)
export const SignatureParamsSchema = type('string')
export const StopPriceParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const IsIsolatedMarginParamsSchema = type("'TRUE' | 'FALSE'")
export const TransFromParamsSchema = type("'SPOT' | 'ISOLATED_MARGIN'")
export const OptionalTransFromParamsSchema = type("'SPOT' | 'ISOLATED_MARGIN'")
export const TransToParamsSchema = type("'SPOT' | 'ISOLATED_MARGIN'")
export const OptionalTransToParamsSchema = type("'SPOT' | 'ISOLATED_MARGIN'")
export const SymbolsParamsSchema = type('string')
export const ArraySymbolsParamsSchema = type('string')
export const TickerTypeParamsSchema = type("'FULL' | 'MINI'")
export const PermissionsParamsSchema = type('string')
export const TransactionTypeParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 1',
  )
export const BeginTimeParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
export const PageParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
export const RowsParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
export const QuoteOrderQtyParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const IcebergQtyParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const FlexibleProductStatusParamsSchema = type("'ALL' | 'SUBSCRIBABLE' | 'UNSUBSCRIBABLE'")
export const OptionalFlexibleProductStatusParamsSchema = type(
  "'ALL' | 'SUBSCRIBABLE' | 'UNSUBSCRIBABLE'",
)
export const OptionalFixedAndActivityProductStatusParamsSchema = type(
  "'ALL' | 'SUBSCRIBABLE' | 'UNSUBSCRIBABLE'",
)
export const FeaturedParamsSchema = type("'ALL' | 'TRUE'")
export const FlexibleProductIdParamsSchema = type('string')
export const FixedAndActivityProjectIdParamsSchema = type('string')
export const FlexibleProductTypeParamsSchema = type("'FAST' | 'NORMAL'")
export const FixedAndActivityProductTypeParamsSchema = type("'ACTIVITY' | 'CUSTOMIZED_FIXED'")
export const SortByParamsSchema = type("'START_TIME' | 'LOT_SIZE' | 'INTEREST_RATE' | 'DURATION'")
export const IsSortAscParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const ProjectIdParamsSchema = type('string')
export const LotParamsSchema = type('string')
export const NeedBtcValuationParamsSchema = type("'true' | 'false'")
export const LendingTypeParamsSchema = type("'DAILY' | 'ACTIVITY' | 'CUSTOMIZED_FIXED'")
export const OptionalPositionIdParamsSchema = type('string')
export const PositionIdParamsSchema = type('string')
export const PositionStatusParamsSchema = type("'HOLDING' | 'REDEEMED'")
export const UserNameParamsSchema = type('string')
export const AlgoParamsSchema = type('string')
export const PageIndexParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
export const SortParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
export const SortColumnParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
export const WorkerStatusParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
export const StartDateParamsSchema = type('string')
export const EndDateParamsSchema = type('string')
export const PageSizeParamsSchema = type('string')
export const SmallPageSizeParamsSchema = type('string')
export const ConfigIdParamsSchema = type('string')
export const ToPoolUserParamsSchema = type('string')
export const HashRateParamsSchema = type('string')
export const WorkerNameParamsSchema = type('string')
export const BlvtTokenNameParamsSchema = type('string')
export const OptionalBlvtTokenNameParamsSchema = type('string')
export const PoolIdParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
export const OptionalPoolIdParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
export const QuoteAssetParamsSchema = type('string')
export const BaseAssetParamsSchema = type('string')
export const QuoteQtyParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const SubAccountEmailParamsSchema = type('string')
export const OptionalSubAccountEmailParamsSchema = type('string')
export const OptionalSubAccountFromEmailParamsSchema = type('string')
export const OptionalSubAccountToEmailParamsSchema = type('string')
export const SubAccountFromEmailParamsSchema = type('string')
export const SubAccountToEmailParamsSchema = type('string')
export const FromSymbolParamsSchema = type('string')
export const ToSymbolParamsSchema = type('string')
export const IsolatedSymbolParamsSchema = type('string')
export const ArchivedParamsSchema = type('string')
export const SideEffectTypeParamsSchema = type("'NO_SIDE_EFFECT' | 'MARGIN_BUY' | 'AUTO_REPAY'")
export const IntervalParamsSchema = type(
  "'1s' | '1m' | '3m' | '5m' | '15m' | '30m' | '1h' | '2h' | '4h' | '6h' | '8h' | '12h' | '1d' | '3d' | '1w' | '1M'",
)
export const CrossMarginAccountTransferTypeParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2',
  )
export const LimitClientOrderIdParamsSchema = type('string')
export const LimitStrategyIdParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
export const LimitStrategyTypeParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
export const LimitIcebergQtyParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const StopClientOrderIdParamsSchema = type('string')
export const StopStrategyIdParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
export const StopStrategyTypeParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
export const OcoStopPriceParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const StopLimitPriceParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const StopIcebergQtyParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const StopLimitTimeInForceParamsSchema = type("'GTC' | 'FOK' | 'IOC'")
export const SubAccountApiKeyParamsSchema = type('string')
export const IpRestrictParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const ThirdPartyParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const ThirdPartyNameParamsSchema = type('string')
export const IpAddressParamsSchema = type('string')
export const OptionalIpAddressParamsSchema = type('string')
export const VipLevelParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
export const ClientTranIdParamsSchema = type('string')
export const OptionalTrailingDeltaParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const ProductIdParamsSchema = type('string')
export const OptionalIsIsolatedParamsSchema = type('string')
export const EmailParamsSchema = type('string')
export const PreventedMatchIdParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
export const CancelRestrictionsParamsSchema = type("'ONLY_NEW' | 'ONLY_PARTIALLY_FILLED'")
export const NetworkParamsSchema = type('string')
export const TargetAssetParamsSchema = type('string')
export const AutoRepayParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const AutoCompoundPlanParamsSchema = type("'NONE' | 'STANDARD' | 'ADVANCE'")
export const WorkingTypeParamsSchema = type("'LIMIT' | 'LIMIT_MAKER'")
export const WorkingSideParamsSchema = type("'BUY' | 'SELL'")
export const WorkingClientOrderIdParamsSchema = type('string')
export const WorkingPriceParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const WorkingQuantityParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const WorkingIcebergQtyParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const WorkingTimeInForceParamsSchema = type("'GTC' | 'IOC' | 'FOK'")
export const PendingTypeParamsSchema = type(
  "'LIMIT' | 'MARKET' | 'STOP_LOSS' | 'STOP_LOSS_LIMIT' | 'TAKE_PROFIT' | 'TAKE_PROFIT_LIMIT' | 'LIMIT_MAKER'",
)
export const PendingSideParamsSchema = type("'BUY' | 'SELL'")
export const PendingClientOrderIdParamsSchema = type('string')
export const PendingPriceParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const PendingStopPriceParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const PendingTrailingDeltaParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const PendingQuantityParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const PendingIcebergQtyParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const PendingTimeInForceParamsSchema = type("'GTC' | 'IOC' | 'FOK'")
export const PendingAboveTypeParamsSchema = type("'LIMIT_MAKER' | 'STOP_LOSS' | 'STOP_LOSS_LIMIT'")
export const PendingAboveClientOrderIdParamsSchema = type('string')
export const PendingAbovePriceParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const PendingAboveStopPriceParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const PendingAboveTrailingDeltaParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const PendingAboveIcebergQtyParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const PendingAboveTimeInForceParamsSchema = type("'GTC' | 'IOC' | 'FOK'")
export const PendingBelowTypeParamsSchema = type("'LIMIT_MAKER' | 'STOP_LOSS' | 'STOP_LOSS_LIMIT'")
export const PendingBelowClientOrderIdParamsSchema = type('string')
export const PendingBelowPriceParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const PendingBelowStopPriceParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const PendingBelowTrailingDeltaParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const PendingBelowIcebergQtyParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
    ? Number(data)
    : Number.NaN
  return Number.isFinite(value) ? value : ctx.error('a number')
})
export const PendingBelowTimeInForceParamsSchema = type("'GTC' | 'IOC' | 'FOK'")

export const ApiKeyAuthSecurityScheme = {
  name: 'X-MBX-APIKEY',
  in: 'header',
  description: 'Binance Public API Key',
  type: 'apiKey',
}
