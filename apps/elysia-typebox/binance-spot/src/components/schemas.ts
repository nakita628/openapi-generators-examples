import { t } from 'elysia'

export const AccountSchema = t.Object({
  makerCommission: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 15 }),
  takerCommission: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 15 }),
  buyerCommission: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 }),
  sellerCommission: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 }),
  commissionRates: t.Object({
    maker: t.String({ example: '0.00150000' }),
    taker: t.String({ example: '0.00150000' }),
    buyer: t.String({ example: '0.00000000' }),
    seller: t.String({ example: '0.00000000' }),
  }),
  canTrade: t.Boolean(),
  canWithdraw: t.Boolean(),
  canDeposit: t.Boolean(),
  brokered: t.Boolean({ example: false }),
  requireSelfTradePrevention: t.Boolean({ example: false }),
  preventSor: t.Boolean({ example: false }),
  updateTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 123456789 }),
  accountType: t.String({ example: 'SPOT' }),
  balances: t.Array(
    t.Object({
      asset: t.String({ example: 'BTC' }),
      free: t.String({ example: '4723846.89208129' }),
      locked: t.String({ example: '0.00000000' }),
    }),
  ),
  permissions: t.Array(t.String({ example: 'SPOT' })),
  uid: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 354937868 }),
})

export const OrderSchema = t.Object({
  symbol: t.String({ example: 'BNBBTC' }),
  origClientOrderId: t.String({ example: 'msXkySR3u5uYwpvRMFsi3u' }),
  orderId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 28 }),
  orderListId: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: -1,
    description: 'Unless OCO, value will be -1',
  }),
  clientOrderId: t.String({ example: '6gCrw2kRUAF9CvJDGP16IP' }),
  transactTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1507725176595 }),
  price: t.String({ example: '1.00000000' }),
  origQty: t.String({ example: '10.00000000' }),
  executedQty: t.String({ example: '10.00000000' }),
  cummulativeQuoteQty: t.String({ example: '10.00000000' }),
  status: t.String({ example: 'FILLED' }),
  timeInForce: t.String({ example: 'GTC' }),
  type: t.String({ example: 'LIMIT' }),
  side: t.String({ example: 'SELL' }),
  selfTradePreventionMode: t.String({ example: 'NONE' }),
})

export const OcoOrderSchema = t.Object({
  orderListId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1929 }),
  contingencyType: t.String({ example: 'OCO' }),
  listStatusType: t.String({ example: 'ALL_DONE' }),
  listOrderStatus: t.String({ example: 'ALL_DONE' }),
  listClientOrderId: t.String({ example: 'C3wyj4WVEktd7u9aVBRXcN' }),
  transactionTime: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1574040868128,
  }),
  symbol: t.String({ example: 'BNBBTC' }),
  orders: t.Array(
    t.Object({
      symbol: t.String(),
      orderId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      clientOrderId: t.String(),
    }),
    {
      example: [
        { symbol: 'BNBBTC', orderId: 2, clientOrderId: 'pO9ufTiFGg3nw2fOdgeOXa' },
        { symbol: 'BNBBTC', orderId: 3, clientOrderId: 'TXOvglzXuaubXAaENpaRCB' },
      ],
    },
  ),
  orderReports: t.Array(
    t.Object({
      symbol: t.String(),
      origClientOrderId: t.String(),
      orderId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      orderListId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
      clientOrderId: t.String(),
      price: t.String(),
      origQty: t.String(),
      executedQty: t.String(),
      cummulativeQuoteQty: t.String(),
      status: t.String(),
      timeInForce: t.String(),
      type: t.String(),
      side: t.String(),
      stopPrice: t.String(),
      selfTradePreventionMode: t.String(),
      transactTime: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    }),
    {
      example: [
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
    },
  ),
})

export const MarginOcoOrderSchema = t.Object({
  orderListId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 }),
  contingencyType: t.String({ example: 'OCO' }),
  listStatusType: t.String({ example: 'ALL_DONE' }),
  listOrderStatus: t.String({ example: 'ALL_DONE' }),
  listClientOrderId: t.String({ example: 'C3wyj4WVEktd7u9aVBRXcN' }),
  transactionTime: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1574040868128,
  }),
  symbol: t.String({ example: 'BNBUSDT' }),
  isIsolated: t.Boolean({ example: false }),
  orders: t.Array(
    t.Object(
      {
        symbol: t.String(),
        orderId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
        clientOrderId: t.String(),
      },
      {
        example: [
          { symbol: 'BNBUSDT', orderId: 2, clientOrderId: 'pO9ufTiFGg3nw2fOdgeOXa' },
          { symbol: 'BNBUSDT', orderId: 3, clientOrderId: 'TXOvglzXuaubXAaENpaRCB' },
        ],
      },
    ),
  ),
  orderReports: t.Array(
    t.Object(
      {
        symbol: t.String(),
        origClientOrderId: t.String(),
        orderId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
        orderListId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
        clientOrderId: t.String(),
        price: t.String(),
        origQty: t.String(),
        executedQty: t.String(),
        cummulativeQuoteQty: t.String(),
        status: t.String(),
        timeInForce: t.String(),
        type: t.String(),
        side: t.String(),
        stopPrice: t.String(),
      },
      {
        example: [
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
      },
    ),
  ),
})

export const OrderDetailsSchema = t.Object({
  symbol: t.String({ example: 'LTCBTC' }),
  orderId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
  orderListId: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: -1,
    description: 'Unless OCO, value will be -1',
  }),
  clientOrderId: t.String({ example: 'myOrder1' }),
  price: t.String({ example: '0.1' }),
  origQty: t.String({ example: '1.0' }),
  executedQty: t.String({ example: '0.0' }),
  cummulativeQuoteQty: t.String({ example: '0.0' }),
  status: t.String({ example: 'NEW' }),
  timeInForce: t.String({ example: 'GTC' }),
  type: t.String({ example: 'LIMIT' }),
  side: t.String({ example: 'BUY' }),
  stopPrice: t.String({ example: '0.0' }),
  icebergQty: t.String({ example: '0.0' }),
  time: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1499827319559 }),
  updateTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1499827319559 }),
  isWorking: t.Boolean(),
  workingTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1499827319559 }),
  origQuoteOrderQty: t.String({ example: '0.00000000' }),
  selfTradePreventionMode: t.String({ example: 'NONE' }),
  preventedMatchId: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
  preventedQuantity: t.Optional(t.String({ example: '1.200000' })),
})

export const OrderResponseAckSchema = t.Object({
  symbol: t.String({ example: 'BTCUSDT' }),
  orderId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 28 }),
  orderListId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: -1 }),
  clientOrderId: t.String({ example: '6gCrw2kRUAF9CvJDGP16IP' }),
  transactTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1507725176595 }),
})

export const OrderResponseResultSchema = t.Object({
  symbol: t.String({ example: 'BTCUSDT' }),
  orderId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 28 }),
  orderListId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: -1 }),
  clientOrderId: t.String({ example: '6gCrw2kRUAF9CvJDGP16IP' }),
  transactTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1507725176595 }),
  price: t.String({ example: '0.00000000' }),
  origQty: t.String({ example: '10.00000000' }),
  executedQty: t.String({ example: '10.00000000' }),
  cummulativeQuoteQty: t.String({ example: '10.00000000' }),
  status: t.String({ example: 'FILLED' }),
  timeInForce: t.String({ example: 'GTC' }),
  type: t.String({ example: 'MARKET' }),
  side: t.String({ example: 'SELL' }),
  strategyId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 })),
  strategyType: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1000000 }),
  ),
  workingTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1507725176595 }),
  selfTradePreventionMode: t.String({ example: 'NONE' }),
})

export const OrderResponseFullSchema = t.Object({
  symbol: t.String({ example: 'BTCUSDT' }),
  orderId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 28 }),
  orderListId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: -1 }),
  clientOrderId: t.String({ example: '6gCrw2kRUAF9CvJDGP16IP' }),
  transactTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1507725176595 }),
  price: t.String({ example: '0.00000000' }),
  origQty: t.String({ example: '10.00000000' }),
  executedQty: t.String({ example: '10.00000000' }),
  cummulativeQuoteQty: t.String({ example: '10.00000000' }),
  status: t.String({ example: 'FILLED' }),
  timeInForce: t.String({ example: 'GTC' }),
  type: t.String({ example: 'MARKET' }),
  side: t.String({ example: 'SELL' }),
  strategyId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 })),
  strategyType: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1000000 }),
  ),
  workingTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1507725176595 }),
  selfTradePreventionMode: t.String({ example: 'NONE' }),
  fills: t.Array(
    t.Object({
      price: t.String({ example: '4000.00000000' }),
      qty: t.String({ example: '1.00000000' }),
      commission: t.String({ example: '4.00000000' }),
      commissionAsset: t.String({ example: 'USDT' }),
    }),
  ),
})

export const MarginOrderSchema = t.Object({
  symbol: t.String({ example: 'LTCBTC' }),
  orderId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 28 }),
  origClientOrderId: t.String({ example: 'msXkySR3u5uYwpvRMFsi3u' }),
  clientOrderId: t.String({ example: '6gCrw2kRUAF9CvJDGP16IP' }),
  price: t.String({ example: '1.00000000' }),
  origQty: t.String({ example: '10.00000000' }),
  executedQty: t.String({ example: '8.00000000' }),
  cummulativeQuoteQty: t.String({ example: '8.00000000' }),
  status: t.String({ example: 'CANCELED' }),
  timeInForce: t.String({ example: 'GTC' }),
  type: t.String({ example: 'LIMIT' }),
  side: t.String({ example: 'SELL' }),
})

export const MarginOrderDetailSchema = t.Object({
  clientOrderId: t.String({ example: 'ZwfQzuDIGpceVhKW5DvCmO' }),
  cummulativeQuoteQty: t.String({ example: '0.00000000' }),
  executedQty: t.String({ example: '0.00000000' }),
  icebergQty: t.String({ example: '0.00000000' }),
  isWorking: t.Boolean(),
  orderId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 213205622 }),
  origQty: t.String({ example: '0.30000000' }),
  price: t.String({ example: '0.00493630' }),
  side: t.String({ example: 'SELL' }),
  status: t.String({ example: 'NEW' }),
  stopPrice: t.String({ example: '0.00000000' }),
  symbol: t.String({ example: 'BNBBTC' }),
  isIsolated: t.Boolean(),
  time: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1562133008725 }),
  timeInForce: t.String({ example: 'GTC' }),
  type: t.String({ example: 'LIMIT' }),
  updateTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1562133008725 }),
  selfTradePreventionMode: t.String({ example: 'NONE' }),
})

export const CanceledMarginOrderDetailSchema = t.Object({
  symbol: t.String({ example: 'BNBUSDT' }),
  isIsolated: t.Boolean(),
  origClientOrderId: t.String({ example: 'E6APeyTJvkMvLMYMqu1KQ4' }),
  orderId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 11 }),
  orderListId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: -1 }),
  clientOrderId: t.String({ example: 'pXLV6Hz6mprAcVYpVMTGgx' }),
  price: t.String({ example: '0.089853' }),
  origQty: t.String({ example: '0.178622' }),
  executedQty: t.String({ example: '0.000000' }),
  cummulativeQuoteQty: t.String({ example: '0.000000' }),
  status: t.String({ example: 'CANCELED' }),
  timeInForce: t.String({ example: 'GTC' }),
  type: t.String({ example: 'LIMIT' }),
  side: t.String({ example: 'BUY' }),
})

export const MarginOrderResponseAckSchema = t.Object({
  symbol: t.String({ example: 'BTCUSDT' }),
  orderId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 28 }),
  clientOrderId: t.String({ example: '6gCrw2kRUAF9CvJDGP16IP' }),
  isIsolated: t.Boolean(),
  transactTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1507725176595 }),
})

export const MarginOrderResponseResultSchema = t.Object({
  symbol: t.String({ example: 'BTCUSDT' }),
  orderId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 28 }),
  clientOrderId: t.String({ example: '6gCrw2kRUAF9CvJDGP16IP' }),
  transactTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1507725176595 }),
  price: t.String({ example: '1.00000000' }),
  origQty: t.String({ example: '10.00000000' }),
  executedQty: t.String({ example: '10.00000000' }),
  cummulativeQuoteQty: t.String({ example: '10.00000000' }),
  status: t.String({ example: 'FILLED' }),
  timeInForce: t.String({ example: 'GTC' }),
  type: t.String({ example: 'MARKET' }),
  isIsolated: t.Boolean(),
  side: t.String({ example: 'SELL' }),
})

export const MarginOrderResponseFullSchema = t.Object({
  symbol: t.String({ example: 'BTCUSDT' }),
  orderId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 28 }),
  clientOrderId: t.String({ example: '6gCrw2kRUAF9CvJDGP16IP' }),
  transactTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1507725176595 }),
  price: t.String({ example: '1.00000000' }),
  origQty: t.String({ example: '10.00000000' }),
  executedQty: t.String({ example: '10.00000000' }),
  cummulativeQuoteQty: t.String({ example: '10.00000000' }),
  status: t.String({ example: 'FILLED' }),
  timeInForce: t.String({ example: 'GTC' }),
  type: t.String({ example: 'MARKET' }),
  side: t.String({ example: 'SELL' }),
  marginBuyBorrowAmount: t.Number({
    format: 'double',
    example: 5,
    description: 'will not return if no margin trade happens',
  }),
  marginBuyBorrowAsset: t.String({
    example: 'BTC',
    description: 'will not return if no margin trade happens',
  }),
  isIsolated: t.Boolean(),
  fills: t.Array(
    t.Object({
      price: t.String({ example: '4000.00000000' }),
      qty: t.String({ example: '1.00000000' }),
      commission: t.String({ example: '4.00000000' }),
      commissionAsset: t.String({ example: 'USDT' }),
    }),
  ),
})

export const MarginTradeSchema = t.Object({
  commission: t.String({ example: '0.00006000' }),
  commissionAsset: t.String({ example: 'BTC' }),
  id: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 28 }),
  isBestMatch: t.Boolean(),
  isBuyer: t.Boolean(),
  isMaker: t.Boolean(),
  orderId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 28 }),
  price: t.String({ example: '0.02000000' }),
  qty: t.String({ example: '1.02000000' }),
  symbol: t.String({ example: 'BNBBTC' }),
  isIsolated: t.Boolean({ example: false }),
  time: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1507725176595 }),
})

export const MarginTransferDetailsSchema = t.Object({
  rows: t.Array(
    t.Object({
      amount: t.String({ example: '0.10000000' }),
      asset: t.String({ example: 'BNB' }),
      status: t.String({ example: 'CONFIRMED' }),
      timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1566898617000 }),
      txId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5240372201 }),
      type: t.Optional(t.String({ example: 'ROLL_IN' })),
      transFrom: t.String({ example: 'SPOT' }),
      transTo: t.String({ example: 'ISOLATED_MARGIN' }),
    }),
  ),
  total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
})

export const IsolatedMarginAccountInfoSchema = t.Object({
  assets: t.Array(
    t.Object({
      baseAsset: t.Object({
        asset: t.String({ example: 'BTC' }),
        borrowEnabled: t.Boolean(),
        borrowed: t.String({ example: '0.00000000' }),
        free: t.String({ example: '0.00000000' }),
        interest: t.String({ example: '0.00000000' }),
        locked: t.String({ example: '0.00000000' }),
        netAsset: t.String({ example: '0.00000000' }),
        netAssetOfBtc: t.String({ example: '0.00000000' }),
        repayEnabled: t.Boolean(),
        totalAsset: t.String({ example: '0.00000000' }),
      }),
      quoteAsset: t.Object({
        asset: t.String({ example: 'USDT' }),
        borrowEnabled: t.Boolean(),
        borrowed: t.String({ example: '0.00000000' }),
        free: t.String({ example: '0.00000000' }),
        interest: t.String({ example: '0.00000000' }),
        locked: t.String({ example: '0.00000000' }),
        netAsset: t.String({ example: '0.00000000' }),
        netAssetOfBtc: t.String({ example: '0.00000000' }),
        repayEnabled: t.Boolean(),
        totalAsset: t.String({ example: '0.00000000' }),
      }),
      symbol: t.String({ example: 'BTCUSDT' }),
      isolatedCreated: t.Boolean(),
      enabled: t.Boolean({ description: 'true-enabled, false-disabled' }),
      marginLevel: t.String({ example: '0.00000000' }),
      marginLevelStatus: t.String({
        example: 'EXCESSIVE',
        description: '"EXCESSIVE", "NORMAL", "MARGIN_CALL", "PRE_LIQUIDATION", "FORCE_LIQUIDATION"',
      }),
      marginRatio: t.String({ example: '0.00000000' }),
      indexPrice: t.String({ example: '10000.00000000' }),
      liquidatePrice: t.String({ example: '1000.00000000' }),
      liquidateRate: t.String({ example: '1.00000000' }),
      tradeEnabled: t.Boolean(),
    }),
  ),
  totalAssetOfBtc: t.String({ example: '0.00000000' }),
  totalLiabilityOfBtc: t.String({ example: '0.00000000' }),
  totalNetAssetOfBtc: t.String({ example: '0.00000000' }),
})

export const BookTickerSchema = t.Object({
  symbol: t.String({ example: 'BNBBTC' }),
  bidPrice: t.String({ example: '16.36240000' }),
  bidQty: t.String({ example: '256.78000000' }),
  askPrice: t.String({ example: '16.36450000' }),
  askQty: t.String({ example: '12.56000000' }),
})

export const BookTickerListSchema = t.Array(BookTickerSchema)

export const PriceTickerSchema = t.Object({
  symbol: t.String({ example: 'BNBBTC' }),
  price: t.String({ example: '0.17160000' }),
})

export const PriceTickerListSchema = t.Array(PriceTickerSchema)

export const RepaymentInfoSchema = t.Object({
  loanCoin: t.String({ example: 'BUSD' }),
  remainingPrincipal: t.String({ example: '100.5' }),
  remainingInterest: t.String({ example: '0' }),
  collateralCoin: t.String({ example: 'BNB' }),
  remainingCollateral: t.String({ example: '5.253' }),
  currentLTV: t.String({ example: '0.25' }),
  repayStatus: t.String({ example: 'Repaying' }),
})

export const RepaymentInfo2Schema = t.Object({
  loanCoin: t.String({ example: 'BUSD' }),
  collateralCoin: t.String({ example: 'BNB' }),
  repayStatus: t.String({ example: 'Repaying' }),
})

export const TickerSchema = t.Object({
  symbol: t.String({ example: 'BNBBTC' }),
  priceChange: t.String({ example: '0.17160000' }),
  priceChangePercent: t.String({ example: '1.060' }),
  prevClosePrice: t.String({ example: '16.35920000' }),
  lastPrice: t.String({ example: '27.84000000' }),
  bidPrice: t.String({ example: '16.34488284' }),
  bidQty: t.String({ example: '16.34488284' }),
  askPrice: t.String({ example: '16.35920000' }),
  askQty: t.String({ example: '25.06000000' }),
  openPrice: t.String({ example: '16.18760000' }),
  highPrice: t.String({ example: '16.55000000' }),
  lowPrice: t.String({ example: '16.16940000' }),
  volume: t.String({ example: '1678279.95000000' }),
  quoteVolume: t.String({ example: '27431289.14792300' }),
  openTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1592808788637 }),
  closeTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1592895188637 }),
  firstId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 62683296 }),
  lastId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 62739253 }),
  count: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 55958 }),
})

export const TickerListSchema = t.Array(TickerSchema)

export const DayTickerSchema = t.Object({
  symbol: t.String({ example: 'BTCUSDT' }),
  priceChange: t.String({ example: '-83.13000000', description: 'Absolute price change' }),
  priceChangePercent: t.String({
    example: '-0.317',
    description: 'Relative price change in percent',
  }),
  weightedAvgPrice: t.String({ example: '26234.58803036', description: 'quoteVolume / volume' }),
  openPrice: t.String({ example: '26304.80000000' }),
  highPrice: t.String({ example: '26397.46000000' }),
  lowPrice: t.String({ example: '26088.34000000' }),
  lastPrice: t.String({ example: '26221.67000000' }),
  volume: t.String({ example: '18495.35066000', description: 'Volume in base asset' }),
  quoteVolume: t.String({ example: '485217905.04210480', description: 'Volume in quote asset' }),
  openTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1695686400000 }),
  closeTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1695772799999 }),
  firstId: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 3220151555,
    description: 'Trade ID of the first trade in the interval',
  }),
  lastId: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 3220849281,
    description: 'Trade ID of the last trade in the interval',
  }),
  count: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 697727,
    description: 'Number of trades in the interval',
  }),
})

export const DayTickerListSchema = t.Array(DayTickerSchema)

export const MyTradeSchema = t.Object({
  symbol: t.String({ example: 'BNBBTC' }),
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 28457,
    description: 'Trade id',
  }),
  orderId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 100234 }),
  orderListId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: -1 }),
  price: t.String({ example: '4.00000100', description: 'Price' }),
  qty: t.String({ example: '12.00000000', description: 'Amount of base asset' }),
  quoteQty: t.String({ example: '48.000012', description: 'Amount of quote asset' }),
  commission: t.String({ example: '10.10000000' }),
  commissionAsset: t.String({ example: 'BNB' }),
  time: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1499865549590,
    description: 'Trade timestamp',
  }),
  isBuyer: t.Boolean({ example: false }),
  isMaker: t.Boolean({ example: false }),
  isBestMatch: t.Boolean(),
})

export const TransactionSchema = t.Object({
  tranId: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 345196462,
    description: 'transaction id',
  }),
})

export const TradeSchema = t.Object({
  id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 345196462,
    description: 'trade id',
  }),
  price: t.String({ example: '9638.99000000', description: 'price' }),
  qty: t.String({ example: '0.02077200', description: 'amount of base asset' }),
  quoteQty: t.String({ example: '0.02077200', description: 'amount of quote asset' }),
  time: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1592887772684,
    description: 'Trade executed timestamp, as same as `T` in the stream',
  }),
  isBuyerMaker: t.Boolean(),
  isBestMatch: t.Boolean(),
})

export const AggTradeSchema = t.Object({
  a: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 26129,
    description: 'Aggregate tradeId',
  }),
  p: t.String({ example: '0.01633102', description: 'Price' }),
  q: t.String({ example: '4.70443515', description: 'Quantity' }),
  f: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 27781,
    description: 'First tradeId',
  }),
  l: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 27781,
    description: 'Last tradeId',
  }),
  T: t.Boolean({ example: 1498793709153, description: 'Timestamp' }),
  m: t.Boolean({ description: 'Was the buyer the maker?' }),
  M: t.Boolean({ description: 'Was the trade the best price match?' }),
})

export const BnbBurnStatusSchema = t.Object({
  spotBNBBurn: t.Boolean(),
  interestBNBBurn: t.Boolean({ example: false }),
})

export const SnapshotSpotSchema = t.Object({
  code: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 200 }),
  msg: t.String({ example: '' }),
  snapshotVos: t.Array(
    t.Object({
      data: t.Object({
        balances: t.Array(
          t.Object({
            asset: t.String({ example: 'BTC' }),
            free: t.String({ example: '0.2' }),
            locked: t.String({ example: '0.001' }),
          }),
        ),
        totalAssetOfBtc: t.String({ example: '0.09905021' }),
      }),
      type: t.String({ example: 'spot' }),
      updateTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576281599000 }),
    }),
  ),
})

export const SnapshotMarginSchema = t.Object({
  code: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 200 }),
  msg: t.String({ example: '' }),
  snapshotVos: t.Array(
    t.Object({
      data: t.Object({
        marginLevel: t.String({ example: '2748.02909813' }),
        totalAssetOfBtc: t.String({ example: '0.00274803' }),
        totalLiabilityOfBtc: t.String({ example: '0.00000100' }),
        totalNetAssetOfBtc: t.String({ example: '0.00274750' }),
        userAssets: t.Array(
          t.Object({
            asset: t.String({ example: 'XRP' }),
            borrowed: t.String({ example: '0.00000000' }),
            free: t.String({ example: '1.00000000' }),
            interest: t.String({ example: '0.00000000' }),
            locked: t.String({ example: '0.00000000' }),
            netAsset: t.String({ example: '1.00000000' }),
          }),
        ),
      }),
      type: t.String({ example: 'margin' }),
      updateTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576281599000 }),
    }),
  ),
})

export const SnapshotFuturesSchema = t.Object({
  code: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 200 }),
  msg: t.String({ example: '' }),
  snapshotVos: t.Array(
    t.Object({
      data: t.Object({
        assets: t.Array(
          t.Object({
            asset: t.String({ example: 'USDT' }),
            marginBalance: t.String({ example: '118.99782335' }),
            walletBalance: t.String({ example: '120.23811389' }),
          }),
        ),
        position: t.Array(
          t.Object({
            entryPrice: t.String({ example: '7130.41000000' }),
            markPrice: t.String({ example: '7257.66239673' }),
            positionAmt: t.String({ example: '0.01000000' }),
            symbol: t.String({ example: 'BTCUSDT' }),
            unRealizedProfit: t.String({ example: '1.24029054' }),
          }),
        ),
      }),
      type: t.String({ example: 'futures' }),
      updateTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576281599000 }),
    }),
  ),
})

export const SubAccountUSDTFuturesDetailsSchema = t.Object({
  futureAccountResp: t.Object({
    email: t.String({ example: 'abc@test.com' }),
    assets: t.Array(
      t.Object({
        asset: t.String({ example: 'USDT' }),
        initialMargin: t.String({ example: '0.00000000' }),
        maintenanceMargin: t.String({ example: '0.00000000' }),
        marginBalance: t.String({ example: '0.88308000' }),
        maxWithdrawAmount: t.String({ example: '0.88308000' }),
        openOrderInitialMargin: t.String({ example: '0.00000000' }),
        positionInitialMargin: t.String({ example: '0.00000000' }),
        unrealizedProfit: t.String({ example: '0.00000000' }),
        walletBalance: t.String({ example: '0.88308000' }),
      }),
    ),
    canDeposit: t.Boolean(),
    canTrade: t.Boolean(),
    canWithdraw: t.Boolean(),
    feeTier: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 2 }),
    maxWithdrawAmount: t.String({ example: '0.88308000' }),
    totalInitialMargin: t.String({ example: '0.00000000' }),
    totalMaintenanceMargin: t.String({ example: '0.00000000' }),
    totalMarginBalance: t.String({ example: '0.88308000' }),
    totalOpenOrderInitialMargin: t.String({ example: '0.00000000' }),
    totalPositionInitialMargin: t.String({ example: '0.00000000' }),
    totalUnrealizedProfit: t.String({ example: '0.00000000' }),
    totalWalletBalance: t.String({ example: '0.88308000' }),
    updateTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1576756674610 }),
  }),
})

export const SubAccountCOINFuturesDetailsSchema = t.Object({
  email: t.String({ example: 'abc@test.com' }),
  assets: t.Array(
    t.Object({
      asset: t.String({ example: 'BTC' }),
      initialMargin: t.String({ example: '0.00000000' }),
      maintenanceMargin: t.String({ example: '0.00000000' }),
      marginBalance: t.String({ example: '0.88308000' }),
      maxWithdrawAmount: t.String({ example: '0.88308000' }),
      openOrderInitialMargin: t.String({ example: '0.00000000' }),
      positionInitialMargin: t.String({ example: '0.00000000' }),
      unrealizedProfit: t.String({ example: '0.00000000' }),
      walletBalance: t.String({ example: '0.88308000' }),
    }),
  ),
  canDeposit: t.Boolean(),
  canTrade: t.Boolean(),
  canWithdraw: t.Boolean(),
  feeTier: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 2 }),
  updateTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1598959682001 }),
})

export const SubAccountUSDTFuturesSummarySchema = t.Object({
  futureAccountSummaryResp: t.Object({
    totalInitialMargin: t.String({ example: '9.83137400' }),
    totalMaintenanceMargin: t.String({ example: '0.41568700' }),
    totalMarginBalance: t.String({ example: '23.03235621' }),
    totalOpenOrderInitialMargin: t.String({ example: '9.00000000' }),
    totalPositionInitialMargin: t.String({ example: '0.83137400' }),
    totalUnrealizedProfit: t.String({ example: '0.03219710' }),
    totalWalletBalance: t.String({ example: '22.15879444' }),
    asset: t.String({ example: 'USD', description: 'The sum of BUSD and USDT' }),
    subAccountList: t.Array(
      t.Object({
        email: t.String({ example: '123@test.com' }),
        totalInitialMargin: t.String({ example: '9.00000000' }),
        totalMaintenanceMargin: t.String({ example: '0.00000000' }),
        totalMarginBalance: t.String({ example: '22.12659734' }),
        totalOpenOrderInitialMargin: t.String({ example: '9.00000000' }),
        totalPositionInitialMargin: t.String({ example: '0.00000000' }),
        totalUnrealizedProfit: t.String({ example: '0.00000000' }),
        totalWalletBalance: t.String({ example: '22.12659734' }),
        asset: t.String({ example: 'USD', description: 'The sum of BUSD and USDT' }),
      }),
    ),
  }),
})

export const SubAccountCOINFuturesSummarySchema = t.Object({
  deliveryAccountSummaryResp: t.Object({
    totalMarginBalanceOfBTC: t.String({ example: 25.03221121 }),
    totalUnrealizedProfitOfBTC: t.String({ example: 0.1223341 }),
    totalWalletBalanceOfBTC: t.String({ example: 22.15879444 }),
    asset: t.String({ example: 'BTC' }),
    subAccountList: t.Array(
      t.Object({
        email: t.String({ example: '123@test.com' }),
        totalMarginBalance: t.String({ example: 22.12659734 }),
        totalUnrealizedProfit: t.String({ example: 0 }),
        totalWalletBalance: t.String({ example: 22.12659734 }),
        asset: t.String({ example: 'BTC' }),
      }),
    ),
  }),
})

export const SubAccountUSDTFuturesPositionRiskSchema = t.Object({
  futurePositionRiskVos: t.Array(
    t.Object({
      entryPrice: t.String({ example: '9975.12000' }),
      leverage: t.String({ example: '50', description: 'current initial leverage' }),
      maxNotional: t.String({
        example: '1000000',
        description: 'notional value limit of current initial leverage',
      }),
      liquidationPrice: t.String({ example: '7963.54' }),
      markPrice: t.String({ example: '9973.50770517' }),
      positionAmount: t.String({ example: '0.010' }),
      symbol: t.String({ example: 'BTCUSDT' }),
      unrealizedProfit: t.String({ example: '-0.01612295' }),
    }),
  ),
})

export const SubAccountCOINFuturesPositionRiskSchema = t.Object({
  deliveryPositionRiskVos: t.Array(
    t.Object({
      entryPrice: t.String({ example: '9975.12000' }),
      markPrice: t.String({ example: '9973.50770517' }),
      leverage: t.String({ example: '20' }),
      isolated: t.String({ example: false }),
      isolatedWallet: t.String({ example: '9973.50770517' }),
      isolatedMargin: t.String({ example: '0.00000000' }),
      isAutoAddMargin: t.String({ example: 'false' }),
      positionSide: t.String({ example: 'BOTH' }),
      positionAmount: t.String({ example: '1.230' }),
      symbol: t.String({ example: 'BTCUSD_201225' }),
      unrealizedProfit: t.String({ example: '-0.01612295' }),
    }),
  ),
})

export const ErrorSchema = t.Object({
  code: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'Error code' }),
  msg: t.String({ example: 'error message', description: 'Error message' }),
})
