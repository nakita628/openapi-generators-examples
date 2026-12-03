import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AccountSchema = Type.Object(
  {
    makerCommission: Type.Integer({ examples: [15] }),
    takerCommission: Type.Integer({ examples: [15] }),
    buyerCommission: Type.Integer({ examples: [0] }),
    sellerCommission: Type.Integer({ examples: [0] }),
    commissionRates: Type.Object({
      maker: Type.String({ examples: ['0.00150000'] }),
      taker: Type.String({ examples: ['0.00150000'] }),
      buyer: Type.String({ examples: ['0.00000000'] }),
      seller: Type.String({ examples: ['0.00000000'] }),
    }),
    canTrade: Type.Boolean(),
    canWithdraw: Type.Boolean(),
    canDeposit: Type.Boolean(),
    brokered: Type.Boolean({ examples: [false] }),
    requireSelfTradePrevention: Type.Boolean({ examples: [false] }),
    preventSor: Type.Boolean({ examples: [false] }),
    updateTime: Type.Integer({ examples: [123456789] }),
    accountType: Type.String({ examples: ['SPOT'] }),
    balances: Type.Array(
      Type.Object({
        asset: Type.String({ examples: ['BTC'] }),
        free: Type.String({ examples: ['4723846.89208129'] }),
        locked: Type.String({ examples: ['0.00000000'] }),
      }),
    ),
    permissions: Type.Array(Type.String({ examples: ['SPOT'] })),
    uid: Type.Integer({ examples: [354937868] }),
  },
  { ref: 'account' },
)

export type Account = Static<typeof AccountSchema>

export const OrderSchema = Type.Object(
  {
    symbol: Type.String({ examples: ['BNBBTC'] }),
    origClientOrderId: Type.String({ examples: ['msXkySR3u5uYwpvRMFsi3u'] }),
    orderId: Type.Integer({ examples: [28] }),
    orderListId: Type.Integer({ description: 'Unless OCO, value will be -1', examples: [-1] }),
    clientOrderId: Type.String({ examples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
    transactTime: Type.Integer({ examples: [1507725176595] }),
    price: Type.String({ examples: ['1.00000000'] }),
    origQty: Type.String({ examples: ['10.00000000'] }),
    executedQty: Type.String({ examples: ['10.00000000'] }),
    cummulativeQuoteQty: Type.String({ examples: ['10.00000000'] }),
    status: Type.String({ examples: ['FILLED'] }),
    timeInForce: Type.String({ examples: ['GTC'] }),
    type: Type.String({ examples: ['LIMIT'] }),
    side: Type.String({ examples: ['SELL'] }),
    selfTradePreventionMode: Type.String({ examples: ['NONE'] }),
  },
  { ref: 'order' },
)

export type Order = Static<typeof OrderSchema>

export const OcoOrderSchema = Type.Object(
  {
    orderListId: Type.Integer({ examples: [1929] }),
    contingencyType: Type.String({ examples: ['OCO'] }),
    listStatusType: Type.String({ examples: ['ALL_DONE'] }),
    listOrderStatus: Type.String({ examples: ['ALL_DONE'] }),
    listClientOrderId: Type.String({ examples: ['C3wyj4WVEktd7u9aVBRXcN'] }),
    transactionTime: Type.Integer({ examples: [1574040868128] }),
    symbol: Type.String({ examples: ['BNBBTC'] }),
    orders: Type.Array(
      Type.Object({ symbol: Type.String(), orderId: Type.Integer(), clientOrderId: Type.String() }),
      {
        examples: [
          [
            { symbol: 'BNBBTC', orderId: 2, clientOrderId: 'pO9ufTiFGg3nw2fOdgeOXa' },
            { symbol: 'BNBBTC', orderId: 3, clientOrderId: 'TXOvglzXuaubXAaENpaRCB' },
          ],
        ],
      },
    ),
    orderReports: Type.Array(
      Type.Object({
        symbol: Type.String(),
        origClientOrderId: Type.String(),
        orderId: Type.Integer(),
        orderListId: Type.Integer(),
        clientOrderId: Type.String(),
        price: Type.String(),
        origQty: Type.String(),
        executedQty: Type.String(),
        cummulativeQuoteQty: Type.String(),
        status: Type.String(),
        timeInForce: Type.String(),
        type: Type.String(),
        side: Type.String(),
        stopPrice: Type.String(),
        selfTradePreventionMode: Type.String(),
        transactTime: Type.Integer(),
      }),
      {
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
      },
    ),
  },
  { ref: 'ocoOrder' },
)

export type OcoOrder = Static<typeof OcoOrderSchema>

export const MarginOcoOrderSchema = Type.Object(
  {
    orderListId: Type.Integer({ examples: [0] }),
    contingencyType: Type.String({ examples: ['OCO'] }),
    listStatusType: Type.String({ examples: ['ALL_DONE'] }),
    listOrderStatus: Type.String({ examples: ['ALL_DONE'] }),
    listClientOrderId: Type.String({ examples: ['C3wyj4WVEktd7u9aVBRXcN'] }),
    transactionTime: Type.Integer({ examples: [1574040868128] }),
    symbol: Type.String({ examples: ['BNBUSDT'] }),
    isIsolated: Type.Boolean({ examples: [false] }),
    orders: Type.Array(
      Type.Object(
        { symbol: Type.String(), orderId: Type.Integer(), clientOrderId: Type.String() },
        {
          examples: [
            [
              { symbol: 'BNBUSDT', orderId: 2, clientOrderId: 'pO9ufTiFGg3nw2fOdgeOXa' },
              { symbol: 'BNBUSDT', orderId: 3, clientOrderId: 'TXOvglzXuaubXAaENpaRCB' },
            ],
          ],
        },
      ),
    ),
    orderReports: Type.Array(
      Type.Object(
        {
          symbol: Type.String(),
          origClientOrderId: Type.String(),
          orderId: Type.Integer(),
          orderListId: Type.Integer(),
          clientOrderId: Type.String(),
          price: Type.String(),
          origQty: Type.String(),
          executedQty: Type.String(),
          cummulativeQuoteQty: Type.String(),
          status: Type.String(),
          timeInForce: Type.String(),
          type: Type.String(),
          side: Type.String(),
          stopPrice: Type.String(),
        },
        {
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
        },
      ),
    ),
  },
  { ref: 'marginOcoOrder' },
)

export type MarginOcoOrder = Static<typeof MarginOcoOrderSchema>

export const OrderDetailsSchema = Type.Object(
  {
    symbol: Type.String({ examples: ['LTCBTC'] }),
    orderId: Type.Integer({ examples: [1] }),
    orderListId: Type.Integer({ description: 'Unless OCO, value will be -1', examples: [-1] }),
    clientOrderId: Type.String({ examples: ['myOrder1'] }),
    price: Type.String({ examples: ['0.1'] }),
    origQty: Type.String({ examples: ['1.0'] }),
    executedQty: Type.String({ examples: ['0.0'] }),
    cummulativeQuoteQty: Type.String({ examples: ['0.0'] }),
    status: Type.String({ examples: ['NEW'] }),
    timeInForce: Type.String({ examples: ['GTC'] }),
    type: Type.String({ examples: ['LIMIT'] }),
    side: Type.String({ examples: ['BUY'] }),
    stopPrice: Type.String({ examples: ['0.0'] }),
    icebergQty: Type.String({ examples: ['0.0'] }),
    time: Type.Integer({ examples: [1499827319559] }),
    updateTime: Type.Integer({ examples: [1499827319559] }),
    isWorking: Type.Boolean(),
    workingTime: Type.Integer({ examples: [1499827319559] }),
    origQuoteOrderQty: Type.String({ examples: ['0.00000000'] }),
    selfTradePreventionMode: Type.String({ examples: ['NONE'] }),
    preventedMatchId: Type.Optional(Type.Integer({ examples: [0] })),
    preventedQuantity: Type.Optional(Type.String({ examples: ['1.200000'] })),
  },
  { ref: 'orderDetails' },
)

export type OrderDetails = Static<typeof OrderDetailsSchema>

export const OrderResponseAckSchema = Type.Object(
  {
    symbol: Type.String({ examples: ['BTCUSDT'] }),
    orderId: Type.Integer({ examples: [28] }),
    orderListId: Type.Integer({ examples: [-1] }),
    clientOrderId: Type.String({ examples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
    transactTime: Type.Integer({ examples: [1507725176595] }),
  },
  { ref: 'orderResponseAck' },
)

export type OrderResponseAck = Static<typeof OrderResponseAckSchema>

export const OrderResponseResultSchema = Type.Object(
  {
    symbol: Type.String({ examples: ['BTCUSDT'] }),
    orderId: Type.Integer({ examples: [28] }),
    orderListId: Type.Integer({ examples: [-1] }),
    clientOrderId: Type.String({ examples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
    transactTime: Type.Integer({ examples: [1507725176595] }),
    price: Type.String({ examples: ['0.00000000'] }),
    origQty: Type.String({ examples: ['10.00000000'] }),
    executedQty: Type.String({ examples: ['10.00000000'] }),
    cummulativeQuoteQty: Type.String({ examples: ['10.00000000'] }),
    status: Type.String({ examples: ['FILLED'] }),
    timeInForce: Type.String({ examples: ['GTC'] }),
    type: Type.String({ examples: ['MARKET'] }),
    side: Type.String({ examples: ['SELL'] }),
    strategyId: Type.Optional(Type.Integer({ examples: [1] })),
    strategyType: Type.Optional(Type.Integer({ examples: [1000000] })),
    workingTime: Type.Integer({ examples: [1507725176595] }),
    selfTradePreventionMode: Type.String({ examples: ['NONE'] }),
  },
  { ref: 'orderResponseResult' },
)

export type OrderResponseResult = Static<typeof OrderResponseResultSchema>

export const OrderResponseFullSchema = Type.Object(
  {
    symbol: Type.String({ examples: ['BTCUSDT'] }),
    orderId: Type.Integer({ examples: [28] }),
    orderListId: Type.Integer({ examples: [-1] }),
    clientOrderId: Type.String({ examples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
    transactTime: Type.Integer({ examples: [1507725176595] }),
    price: Type.String({ examples: ['0.00000000'] }),
    origQty: Type.String({ examples: ['10.00000000'] }),
    executedQty: Type.String({ examples: ['10.00000000'] }),
    cummulativeQuoteQty: Type.String({ examples: ['10.00000000'] }),
    status: Type.String({ examples: ['FILLED'] }),
    timeInForce: Type.String({ examples: ['GTC'] }),
    type: Type.String({ examples: ['MARKET'] }),
    side: Type.String({ examples: ['SELL'] }),
    strategyId: Type.Optional(Type.Integer({ examples: [1] })),
    strategyType: Type.Optional(Type.Integer({ examples: [1000000] })),
    workingTime: Type.Integer({ examples: [1507725176595] }),
    selfTradePreventionMode: Type.String({ examples: ['NONE'] }),
    fills: Type.Array(
      Type.Object({
        price: Type.String({ examples: ['4000.00000000'] }),
        qty: Type.String({ examples: ['1.00000000'] }),
        commission: Type.String({ examples: ['4.00000000'] }),
        commissionAsset: Type.String({ examples: ['USDT'] }),
      }),
    ),
  },
  { ref: 'orderResponseFull' },
)

export type OrderResponseFull = Static<typeof OrderResponseFullSchema>

export const MarginOrderSchema = Type.Object(
  {
    symbol: Type.String({ examples: ['LTCBTC'] }),
    orderId: Type.Integer({ examples: [28] }),
    origClientOrderId: Type.String({ examples: ['msXkySR3u5uYwpvRMFsi3u'] }),
    clientOrderId: Type.String({ examples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
    price: Type.String({ examples: ['1.00000000'] }),
    origQty: Type.String({ examples: ['10.00000000'] }),
    executedQty: Type.String({ examples: ['8.00000000'] }),
    cummulativeQuoteQty: Type.String({ examples: ['8.00000000'] }),
    status: Type.String({ examples: ['CANCELED'] }),
    timeInForce: Type.String({ examples: ['GTC'] }),
    type: Type.String({ examples: ['LIMIT'] }),
    side: Type.String({ examples: ['SELL'] }),
  },
  { ref: 'marginOrder' },
)

export type MarginOrder = Static<typeof MarginOrderSchema>

export const MarginOrderDetailSchema = Type.Object(
  {
    clientOrderId: Type.String({ examples: ['ZwfQzuDIGpceVhKW5DvCmO'] }),
    cummulativeQuoteQty: Type.String({ examples: ['0.00000000'] }),
    executedQty: Type.String({ examples: ['0.00000000'] }),
    icebergQty: Type.String({ examples: ['0.00000000'] }),
    isWorking: Type.Boolean(),
    orderId: Type.Integer({ examples: [213205622] }),
    origQty: Type.String({ examples: ['0.30000000'] }),
    price: Type.String({ examples: ['0.00493630'] }),
    side: Type.String({ examples: ['SELL'] }),
    status: Type.String({ examples: ['NEW'] }),
    stopPrice: Type.String({ examples: ['0.00000000'] }),
    symbol: Type.String({ examples: ['BNBBTC'] }),
    isIsolated: Type.Boolean(),
    time: Type.Integer({ examples: [1562133008725] }),
    timeInForce: Type.String({ examples: ['GTC'] }),
    type: Type.String({ examples: ['LIMIT'] }),
    updateTime: Type.Integer({ examples: [1562133008725] }),
    selfTradePreventionMode: Type.String({ examples: ['NONE'] }),
  },
  { ref: 'marginOrderDetail' },
)

export type MarginOrderDetail = Static<typeof MarginOrderDetailSchema>

export const CanceledMarginOrderDetailSchema = Type.Object(
  {
    symbol: Type.String({ examples: ['BNBUSDT'] }),
    isIsolated: Type.Boolean(),
    origClientOrderId: Type.String({ examples: ['E6APeyTJvkMvLMYMqu1KQ4'] }),
    orderId: Type.Integer({ examples: [11] }),
    orderListId: Type.Integer({ examples: [-1] }),
    clientOrderId: Type.String({ examples: ['pXLV6Hz6mprAcVYpVMTGgx'] }),
    price: Type.String({ examples: ['0.089853'] }),
    origQty: Type.String({ examples: ['0.178622'] }),
    executedQty: Type.String({ examples: ['0.000000'] }),
    cummulativeQuoteQty: Type.String({ examples: ['0.000000'] }),
    status: Type.String({ examples: ['CANCELED'] }),
    timeInForce: Type.String({ examples: ['GTC'] }),
    type: Type.String({ examples: ['LIMIT'] }),
    side: Type.String({ examples: ['BUY'] }),
  },
  { ref: 'canceledMarginOrderDetail' },
)

export type CanceledMarginOrderDetail = Static<typeof CanceledMarginOrderDetailSchema>

export const MarginOrderResponseAckSchema = Type.Object(
  {
    symbol: Type.String({ examples: ['BTCUSDT'] }),
    orderId: Type.Integer({ examples: [28] }),
    clientOrderId: Type.String({ examples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
    isIsolated: Type.Boolean(),
    transactTime: Type.Integer({ examples: [1507725176595] }),
  },
  { ref: 'marginOrderResponseAck' },
)

export type MarginOrderResponseAck = Static<typeof MarginOrderResponseAckSchema>

export const MarginOrderResponseResultSchema = Type.Object(
  {
    symbol: Type.String({ examples: ['BTCUSDT'] }),
    orderId: Type.Integer({ examples: [28] }),
    clientOrderId: Type.String({ examples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
    transactTime: Type.Integer({ examples: [1507725176595] }),
    price: Type.String({ examples: ['1.00000000'] }),
    origQty: Type.String({ examples: ['10.00000000'] }),
    executedQty: Type.String({ examples: ['10.00000000'] }),
    cummulativeQuoteQty: Type.String({ examples: ['10.00000000'] }),
    status: Type.String({ examples: ['FILLED'] }),
    timeInForce: Type.String({ examples: ['GTC'] }),
    type: Type.String({ examples: ['MARKET'] }),
    isIsolated: Type.Boolean(),
    side: Type.String({ examples: ['SELL'] }),
  },
  { ref: 'marginOrderResponseResult' },
)

export type MarginOrderResponseResult = Static<typeof MarginOrderResponseResultSchema>

export const MarginOrderResponseFullSchema = Type.Object(
  {
    symbol: Type.String({ examples: ['BTCUSDT'] }),
    orderId: Type.Integer({ examples: [28] }),
    clientOrderId: Type.String({ examples: ['6gCrw2kRUAF9CvJDGP16IP'] }),
    transactTime: Type.Integer({ examples: [1507725176595] }),
    price: Type.String({ examples: ['1.00000000'] }),
    origQty: Type.String({ examples: ['10.00000000'] }),
    executedQty: Type.String({ examples: ['10.00000000'] }),
    cummulativeQuoteQty: Type.String({ examples: ['10.00000000'] }),
    status: Type.String({ examples: ['FILLED'] }),
    timeInForce: Type.String({ examples: ['GTC'] }),
    type: Type.String({ examples: ['MARKET'] }),
    side: Type.String({ examples: ['SELL'] }),
    marginBuyBorrowAmount: Type.Number({
      description: 'will not return if no margin trade happens',
      examples: [5],
    }),
    marginBuyBorrowAsset: Type.String({
      description: 'will not return if no margin trade happens',
      examples: ['BTC'],
    }),
    isIsolated: Type.Boolean(),
    fills: Type.Array(
      Type.Object({
        price: Type.String({ examples: ['4000.00000000'] }),
        qty: Type.String({ examples: ['1.00000000'] }),
        commission: Type.String({ examples: ['4.00000000'] }),
        commissionAsset: Type.String({ examples: ['USDT'] }),
      }),
    ),
  },
  { ref: 'marginOrderResponseFull' },
)

export type MarginOrderResponseFull = Static<typeof MarginOrderResponseFullSchema>

export const MarginTradeSchema = Type.Object(
  {
    commission: Type.String({ examples: ['0.00006000'] }),
    commissionAsset: Type.String({ examples: ['BTC'] }),
    id: Type.Integer({ examples: [28] }),
    isBestMatch: Type.Boolean(),
    isBuyer: Type.Boolean(),
    isMaker: Type.Boolean(),
    orderId: Type.Integer({ examples: [28] }),
    price: Type.String({ examples: ['0.02000000'] }),
    qty: Type.String({ examples: ['1.02000000'] }),
    symbol: Type.String({ examples: ['BNBBTC'] }),
    isIsolated: Type.Boolean({ examples: [false] }),
    time: Type.Integer({ examples: [1507725176595] }),
  },
  { ref: 'marginTrade' },
)

export type MarginTrade = Static<typeof MarginTradeSchema>

export const MarginTransferDetailsSchema = Type.Object(
  {
    rows: Type.Array(
      Type.Object({
        amount: Type.String({ examples: ['0.10000000'] }),
        asset: Type.String({ examples: ['BNB'] }),
        status: Type.String({ examples: ['CONFIRMED'] }),
        timestamp: Type.Integer({ examples: [1566898617000] }),
        txId: Type.Integer({ examples: [5240372201] }),
        type: Type.Optional(Type.String({ examples: ['ROLL_IN'] })),
        transFrom: Type.String({ examples: ['SPOT'] }),
        transTo: Type.String({ examples: ['ISOLATED_MARGIN'] }),
      }),
    ),
    total: Type.Integer({ examples: [1] }),
  },
  { ref: 'marginTransferDetails' },
)

export type MarginTransferDetails = Static<typeof MarginTransferDetailsSchema>

export const IsolatedMarginAccountInfoSchema = Type.Object(
  {
    assets: Type.Array(
      Type.Object({
        baseAsset: Type.Object({
          asset: Type.String({ examples: ['BTC'] }),
          borrowEnabled: Type.Boolean(),
          borrowed: Type.String({ examples: ['0.00000000'] }),
          free: Type.String({ examples: ['0.00000000'] }),
          interest: Type.String({ examples: ['0.00000000'] }),
          locked: Type.String({ examples: ['0.00000000'] }),
          netAsset: Type.String({ examples: ['0.00000000'] }),
          netAssetOfBtc: Type.String({ examples: ['0.00000000'] }),
          repayEnabled: Type.Boolean(),
          totalAsset: Type.String({ examples: ['0.00000000'] }),
        }),
        quoteAsset: Type.Object({
          asset: Type.String({ examples: ['USDT'] }),
          borrowEnabled: Type.Boolean(),
          borrowed: Type.String({ examples: ['0.00000000'] }),
          free: Type.String({ examples: ['0.00000000'] }),
          interest: Type.String({ examples: ['0.00000000'] }),
          locked: Type.String({ examples: ['0.00000000'] }),
          netAsset: Type.String({ examples: ['0.00000000'] }),
          netAssetOfBtc: Type.String({ examples: ['0.00000000'] }),
          repayEnabled: Type.Boolean(),
          totalAsset: Type.String({ examples: ['0.00000000'] }),
        }),
        symbol: Type.String({ examples: ['BTCUSDT'] }),
        isolatedCreated: Type.Boolean(),
        enabled: Type.Boolean({ description: 'true-enabled, false-disabled' }),
        marginLevel: Type.String({ examples: ['0.00000000'] }),
        marginLevelStatus: Type.String({
          description:
            '"EXCESSIVE", "NORMAL", "MARGIN_CALL", "PRE_LIQUIDATION", "FORCE_LIQUIDATION"',
          examples: ['EXCESSIVE'],
        }),
        marginRatio: Type.String({ examples: ['0.00000000'] }),
        indexPrice: Type.String({ examples: ['10000.00000000'] }),
        liquidatePrice: Type.String({ examples: ['1000.00000000'] }),
        liquidateRate: Type.String({ examples: ['1.00000000'] }),
        tradeEnabled: Type.Boolean(),
      }),
    ),
    totalAssetOfBtc: Type.String({ examples: ['0.00000000'] }),
    totalLiabilityOfBtc: Type.String({ examples: ['0.00000000'] }),
    totalNetAssetOfBtc: Type.String({ examples: ['0.00000000'] }),
  },
  { ref: 'isolatedMarginAccountInfo' },
)

export type IsolatedMarginAccountInfo = Static<typeof IsolatedMarginAccountInfoSchema>

export const BookTickerSchema = Type.Object(
  {
    symbol: Type.String({ examples: ['BNBBTC'] }),
    bidPrice: Type.String({ examples: ['16.36240000'] }),
    bidQty: Type.String({ examples: ['256.78000000'] }),
    askPrice: Type.String({ examples: ['16.36450000'] }),
    askQty: Type.String({ examples: ['12.56000000'] }),
  },
  { ref: 'bookTicker' },
)

export type BookTicker = Static<typeof BookTickerSchema>

export const BookTickerListSchema = Type.Array(BookTickerSchema, { ref: 'bookTickerList' })

export type BookTickerList = Static<typeof BookTickerListSchema>

export const PriceTickerSchema = Type.Object(
  {
    symbol: Type.String({ examples: ['BNBBTC'] }),
    price: Type.String({ examples: ['0.17160000'] }),
  },
  { ref: 'priceTicker' },
)

export type PriceTicker = Static<typeof PriceTickerSchema>

export const PriceTickerListSchema = Type.Array(PriceTickerSchema, { ref: 'priceTickerList' })

export type PriceTickerList = Static<typeof PriceTickerListSchema>

export const RepaymentInfoSchema = Type.Object(
  {
    loanCoin: Type.String({ examples: ['BUSD'] }),
    remainingPrincipal: Type.String({ examples: ['100.5'] }),
    remainingInterest: Type.String({ examples: ['0'] }),
    collateralCoin: Type.String({ examples: ['BNB'] }),
    remainingCollateral: Type.String({ examples: ['5.253'] }),
    currentLTV: Type.String({ examples: ['0.25'] }),
    repayStatus: Type.String({ examples: ['Repaying'] }),
  },
  { ref: 'repaymentInfo' },
)

export type RepaymentInfo = Static<typeof RepaymentInfoSchema>

export const RepaymentInfo2Schema = Type.Object(
  {
    loanCoin: Type.String({ examples: ['BUSD'] }),
    collateralCoin: Type.String({ examples: ['BNB'] }),
    repayStatus: Type.String({ examples: ['Repaying'] }),
  },
  { ref: 'repaymentInfo2' },
)

export type RepaymentInfo2 = Static<typeof RepaymentInfo2Schema>

export const TickerSchema = Type.Object(
  {
    symbol: Type.String({ examples: ['BNBBTC'] }),
    priceChange: Type.String({ examples: ['0.17160000'] }),
    priceChangePercent: Type.String({ examples: ['1.060'] }),
    prevClosePrice: Type.String({ examples: ['16.35920000'] }),
    lastPrice: Type.String({ examples: ['27.84000000'] }),
    bidPrice: Type.String({ examples: ['16.34488284'] }),
    bidQty: Type.String({ examples: ['16.34488284'] }),
    askPrice: Type.String({ examples: ['16.35920000'] }),
    askQty: Type.String({ examples: ['25.06000000'] }),
    openPrice: Type.String({ examples: ['16.18760000'] }),
    highPrice: Type.String({ examples: ['16.55000000'] }),
    lowPrice: Type.String({ examples: ['16.16940000'] }),
    volume: Type.String({ examples: ['1678279.95000000'] }),
    quoteVolume: Type.String({ examples: ['27431289.14792300'] }),
    openTime: Type.Integer({ examples: [1592808788637] }),
    closeTime: Type.Integer({ examples: [1592895188637] }),
    firstId: Type.Integer({ examples: [62683296] }),
    lastId: Type.Integer({ examples: [62739253] }),
    count: Type.Integer({ examples: [55958] }),
  },
  { ref: 'ticker' },
)

export type Ticker = Static<typeof TickerSchema>

export const TickerListSchema = Type.Array(TickerSchema, { ref: 'tickerList' })

export type TickerList = Static<typeof TickerListSchema>

export const DayTickerSchema = Type.Object(
  {
    symbol: Type.String({ examples: ['BTCUSDT'] }),
    priceChange: Type.String({ description: 'Absolute price change', examples: ['-83.13000000'] }),
    priceChangePercent: Type.String({
      description: 'Relative price change in percent',
      examples: ['-0.317'],
    }),
    weightedAvgPrice: Type.String({
      description: 'quoteVolume / volume',
      examples: ['26234.58803036'],
    }),
    openPrice: Type.String({ examples: ['26304.80000000'] }),
    highPrice: Type.String({ examples: ['26397.46000000'] }),
    lowPrice: Type.String({ examples: ['26088.34000000'] }),
    lastPrice: Type.String({ examples: ['26221.67000000'] }),
    volume: Type.String({ description: 'Volume in base asset', examples: ['18495.35066000'] }),
    quoteVolume: Type.String({
      description: 'Volume in quote asset',
      examples: ['485217905.04210480'],
    }),
    openTime: Type.Integer({ examples: [1695686400000] }),
    closeTime: Type.Integer({ examples: [1695772799999] }),
    firstId: Type.Integer({
      description: 'Trade ID of the first trade in the interval',
      examples: [3220151555],
    }),
    lastId: Type.Integer({
      description: 'Trade ID of the last trade in the interval',
      examples: [3220849281],
    }),
    count: Type.Integer({ description: 'Number of trades in the interval', examples: [697727] }),
  },
  { ref: 'dayTicker' },
)

export type DayTicker = Static<typeof DayTickerSchema>

export const DayTickerListSchema = Type.Array(DayTickerSchema, { ref: 'dayTickerList' })

export type DayTickerList = Static<typeof DayTickerListSchema>

export const MyTradeSchema = Type.Object(
  {
    symbol: Type.String({ examples: ['BNBBTC'] }),
    id: Type.Integer({ description: 'Trade id', examples: [28457] }),
    orderId: Type.Integer({ examples: [100234] }),
    orderListId: Type.Integer({ examples: [-1] }),
    price: Type.String({ description: 'Price', examples: ['4.00000100'] }),
    qty: Type.String({ description: 'Amount of base asset', examples: ['12.00000000'] }),
    quoteQty: Type.String({ description: 'Amount of quote asset', examples: ['48.000012'] }),
    commission: Type.String({ examples: ['10.10000000'] }),
    commissionAsset: Type.String({ examples: ['BNB'] }),
    time: Type.Integer({ description: 'Trade timestamp', examples: [1499865549590] }),
    isBuyer: Type.Boolean({ examples: [false] }),
    isMaker: Type.Boolean({ examples: [false] }),
    isBestMatch: Type.Boolean(),
  },
  { ref: 'myTrade' },
)

export type MyTrade = Static<typeof MyTradeSchema>

export const TransactionSchema = Type.Object(
  { tranId: Type.Integer({ description: 'transaction id', examples: [345196462] }) },
  { ref: 'transaction' },
)

export type Transaction = Static<typeof TransactionSchema>

export const TradeSchema = Type.Object(
  {
    id: Type.Integer({ description: 'trade id', examples: [345196462] }),
    price: Type.String({ description: 'price', examples: ['9638.99000000'] }),
    qty: Type.String({ description: 'amount of base asset', examples: ['0.02077200'] }),
    quoteQty: Type.String({ description: 'amount of quote asset', examples: ['0.02077200'] }),
    time: Type.Integer({
      description: 'Trade executed timestamp, as same as `T` in the stream',
      examples: [1592887772684],
    }),
    isBuyerMaker: Type.Boolean(),
    isBestMatch: Type.Boolean(),
  },
  { ref: 'trade' },
)

export type Trade = Static<typeof TradeSchema>

export const AggTradeSchema = Type.Object(
  {
    a: Type.Integer({ description: 'Aggregate tradeId', examples: [26129] }),
    p: Type.String({ description: 'Price', examples: ['0.01633102'] }),
    q: Type.String({ description: 'Quantity', examples: ['4.70443515'] }),
    f: Type.Integer({ description: 'First tradeId', examples: [27781] }),
    l: Type.Integer({ description: 'Last tradeId', examples: [27781] }),
    T: Type.Boolean({ description: 'Timestamp', examples: [1498793709153] }),
    m: Type.Boolean({ description: 'Was the buyer the maker?' }),
    M: Type.Boolean({ description: 'Was the trade the best price match?' }),
  },
  { ref: 'aggTrade' },
)

export type AggTrade = Static<typeof AggTradeSchema>

export const BnbBurnStatusSchema = Type.Object(
  { spotBNBBurn: Type.Boolean(), interestBNBBurn: Type.Boolean({ examples: [false] }) },
  { ref: 'bnbBurnStatus' },
)

export type BnbBurnStatus = Static<typeof BnbBurnStatusSchema>

export const SnapshotSpotSchema = Type.Object(
  {
    code: Type.Integer({ examples: [200] }),
    msg: Type.String({ examples: [''] }),
    snapshotVos: Type.Array(
      Type.Object({
        data: Type.Object({
          balances: Type.Array(
            Type.Object({
              asset: Type.String({ examples: ['BTC'] }),
              free: Type.String({ examples: ['0.2'] }),
              locked: Type.String({ examples: ['0.001'] }),
            }),
          ),
          totalAssetOfBtc: Type.String({ examples: ['0.09905021'] }),
        }),
        type: Type.String({ examples: ['spot'] }),
        updateTime: Type.Integer({ examples: [1576281599000] }),
      }),
    ),
  },
  { ref: 'snapshotSpot' },
)

export type SnapshotSpot = Static<typeof SnapshotSpotSchema>

export const SnapshotMarginSchema = Type.Object(
  {
    code: Type.Integer({ examples: [200] }),
    msg: Type.String({ examples: [''] }),
    snapshotVos: Type.Array(
      Type.Object({
        data: Type.Object({
          marginLevel: Type.String({ examples: ['2748.02909813'] }),
          totalAssetOfBtc: Type.String({ examples: ['0.00274803'] }),
          totalLiabilityOfBtc: Type.String({ examples: ['0.00000100'] }),
          totalNetAssetOfBtc: Type.String({ examples: ['0.00274750'] }),
          userAssets: Type.Array(
            Type.Object({
              asset: Type.String({ examples: ['XRP'] }),
              borrowed: Type.String({ examples: ['0.00000000'] }),
              free: Type.String({ examples: ['1.00000000'] }),
              interest: Type.String({ examples: ['0.00000000'] }),
              locked: Type.String({ examples: ['0.00000000'] }),
              netAsset: Type.String({ examples: ['1.00000000'] }),
            }),
          ),
        }),
        type: Type.String({ examples: ['margin'] }),
        updateTime: Type.Integer({ examples: [1576281599000] }),
      }),
    ),
  },
  { ref: 'snapshotMargin' },
)

export type SnapshotMargin = Static<typeof SnapshotMarginSchema>

export const SnapshotFuturesSchema = Type.Object(
  {
    code: Type.Integer({ examples: [200] }),
    msg: Type.String({ examples: [''] }),
    snapshotVos: Type.Array(
      Type.Object({
        data: Type.Object({
          assets: Type.Array(
            Type.Object({
              asset: Type.String({ examples: ['USDT'] }),
              marginBalance: Type.String({ examples: ['118.99782335'] }),
              walletBalance: Type.String({ examples: ['120.23811389'] }),
            }),
          ),
          position: Type.Array(
            Type.Object({
              entryPrice: Type.String({ examples: ['7130.41000000'] }),
              markPrice: Type.String({ examples: ['7257.66239673'] }),
              positionAmt: Type.String({ examples: ['0.01000000'] }),
              symbol: Type.String({ examples: ['BTCUSDT'] }),
              unRealizedProfit: Type.String({ examples: ['1.24029054'] }),
            }),
          ),
        }),
        type: Type.String({ examples: ['futures'] }),
        updateTime: Type.Integer({ examples: [1576281599000] }),
      }),
    ),
  },
  { ref: 'snapshotFutures' },
)

export type SnapshotFutures = Static<typeof SnapshotFuturesSchema>

export const SubAccountUSDTFuturesDetailsSchema = Type.Object(
  {
    futureAccountResp: Type.Object({
      email: Type.String({ examples: ['abc@test.com'] }),
      assets: Type.Array(
        Type.Object({
          asset: Type.String({ examples: ['USDT'] }),
          initialMargin: Type.String({ examples: ['0.00000000'] }),
          maintenanceMargin: Type.String({ examples: ['0.00000000'] }),
          marginBalance: Type.String({ examples: ['0.88308000'] }),
          maxWithdrawAmount: Type.String({ examples: ['0.88308000'] }),
          openOrderInitialMargin: Type.String({ examples: ['0.00000000'] }),
          positionInitialMargin: Type.String({ examples: ['0.00000000'] }),
          unrealizedProfit: Type.String({ examples: ['0.00000000'] }),
          walletBalance: Type.String({ examples: ['0.88308000'] }),
        }),
      ),
      canDeposit: Type.Boolean(),
      canTrade: Type.Boolean(),
      canWithdraw: Type.Boolean(),
      feeTier: Type.Integer({ examples: [2] }),
      maxWithdrawAmount: Type.String({ examples: ['0.88308000'] }),
      totalInitialMargin: Type.String({ examples: ['0.00000000'] }),
      totalMaintenanceMargin: Type.String({ examples: ['0.00000000'] }),
      totalMarginBalance: Type.String({ examples: ['0.88308000'] }),
      totalOpenOrderInitialMargin: Type.String({ examples: ['0.00000000'] }),
      totalPositionInitialMargin: Type.String({ examples: ['0.00000000'] }),
      totalUnrealizedProfit: Type.String({ examples: ['0.00000000'] }),
      totalWalletBalance: Type.String({ examples: ['0.88308000'] }),
      updateTime: Type.Integer({ examples: [1576756674610] }),
    }),
  },
  { ref: 'subAccountUSDTFuturesDetails' },
)

export type SubAccountUSDTFuturesDetails = Static<typeof SubAccountUSDTFuturesDetailsSchema>

export const SubAccountCOINFuturesDetailsSchema = Type.Object(
  {
    email: Type.String({ examples: ['abc@test.com'] }),
    assets: Type.Array(
      Type.Object({
        asset: Type.String({ examples: ['BTC'] }),
        initialMargin: Type.String({ examples: ['0.00000000'] }),
        maintenanceMargin: Type.String({ examples: ['0.00000000'] }),
        marginBalance: Type.String({ examples: ['0.88308000'] }),
        maxWithdrawAmount: Type.String({ examples: ['0.88308000'] }),
        openOrderInitialMargin: Type.String({ examples: ['0.00000000'] }),
        positionInitialMargin: Type.String({ examples: ['0.00000000'] }),
        unrealizedProfit: Type.String({ examples: ['0.00000000'] }),
        walletBalance: Type.String({ examples: ['0.88308000'] }),
      }),
    ),
    canDeposit: Type.Boolean(),
    canTrade: Type.Boolean(),
    canWithdraw: Type.Boolean(),
    feeTier: Type.Integer({ examples: [2] }),
    updateTime: Type.Integer({ examples: [1598959682001] }),
  },
  { ref: 'subAccountCOINFuturesDetails' },
)

export type SubAccountCOINFuturesDetails = Static<typeof SubAccountCOINFuturesDetailsSchema>

export const SubAccountUSDTFuturesSummarySchema = Type.Object(
  {
    futureAccountSummaryResp: Type.Object({
      totalInitialMargin: Type.String({ examples: ['9.83137400'] }),
      totalMaintenanceMargin: Type.String({ examples: ['0.41568700'] }),
      totalMarginBalance: Type.String({ examples: ['23.03235621'] }),
      totalOpenOrderInitialMargin: Type.String({ examples: ['9.00000000'] }),
      totalPositionInitialMargin: Type.String({ examples: ['0.83137400'] }),
      totalUnrealizedProfit: Type.String({ examples: ['0.03219710'] }),
      totalWalletBalance: Type.String({ examples: ['22.15879444'] }),
      asset: Type.String({ description: 'The sum of BUSD and USDT', examples: ['USD'] }),
      subAccountList: Type.Array(
        Type.Object({
          email: Type.String({ examples: ['123@test.com'] }),
          totalInitialMargin: Type.String({ examples: ['9.00000000'] }),
          totalMaintenanceMargin: Type.String({ examples: ['0.00000000'] }),
          totalMarginBalance: Type.String({ examples: ['22.12659734'] }),
          totalOpenOrderInitialMargin: Type.String({ examples: ['9.00000000'] }),
          totalPositionInitialMargin: Type.String({ examples: ['0.00000000'] }),
          totalUnrealizedProfit: Type.String({ examples: ['0.00000000'] }),
          totalWalletBalance: Type.String({ examples: ['22.12659734'] }),
          asset: Type.String({ description: 'The sum of BUSD and USDT', examples: ['USD'] }),
        }),
      ),
    }),
  },
  { ref: 'subAccountUSDTFuturesSummary' },
)

export type SubAccountUSDTFuturesSummary = Static<typeof SubAccountUSDTFuturesSummarySchema>

export const SubAccountCOINFuturesSummarySchema = Type.Object(
  {
    deliveryAccountSummaryResp: Type.Object({
      totalMarginBalanceOfBTC: Type.String({ examples: [25.03221121] }),
      totalUnrealizedProfitOfBTC: Type.String({ examples: [0.1223341] }),
      totalWalletBalanceOfBTC: Type.String({ examples: [22.15879444] }),
      asset: Type.String({ examples: ['BTC'] }),
      subAccountList: Type.Array(
        Type.Object({
          email: Type.String({ examples: ['123@test.com'] }),
          totalMarginBalance: Type.String({ examples: [22.12659734] }),
          totalUnrealizedProfit: Type.String({ examples: [0] }),
          totalWalletBalance: Type.String({ examples: [22.12659734] }),
          asset: Type.String({ examples: ['BTC'] }),
        }),
      ),
    }),
  },
  { ref: 'subAccountCOINFuturesSummary' },
)

export type SubAccountCOINFuturesSummary = Static<typeof SubAccountCOINFuturesSummarySchema>

export const SubAccountUSDTFuturesPositionRiskSchema = Type.Object(
  {
    futurePositionRiskVos: Type.Array(
      Type.Object({
        entryPrice: Type.String({ examples: ['9975.12000'] }),
        leverage: Type.String({ description: 'current initial leverage', examples: ['50'] }),
        maxNotional: Type.String({
          description: 'notional value limit of current initial leverage',
          examples: ['1000000'],
        }),
        liquidationPrice: Type.String({ examples: ['7963.54'] }),
        markPrice: Type.String({ examples: ['9973.50770517'] }),
        positionAmount: Type.String({ examples: ['0.010'] }),
        symbol: Type.String({ examples: ['BTCUSDT'] }),
        unrealizedProfit: Type.String({ examples: ['-0.01612295'] }),
      }),
    ),
  },
  { ref: 'subAccountUSDTFuturesPositionRisk' },
)

export type SubAccountUSDTFuturesPositionRisk = Static<
  typeof SubAccountUSDTFuturesPositionRiskSchema
>

export const SubAccountCOINFuturesPositionRiskSchema = Type.Object(
  {
    deliveryPositionRiskVos: Type.Array(
      Type.Object({
        entryPrice: Type.String({ examples: ['9975.12000'] }),
        markPrice: Type.String({ examples: ['9973.50770517'] }),
        leverage: Type.String({ examples: ['20'] }),
        isolated: Type.String({ examples: [false] }),
        isolatedWallet: Type.String({ examples: ['9973.50770517'] }),
        isolatedMargin: Type.String({ examples: ['0.00000000'] }),
        isAutoAddMargin: Type.String({ examples: ['false'] }),
        positionSide: Type.String({ examples: ['BOTH'] }),
        positionAmount: Type.String({ examples: ['1.230'] }),
        symbol: Type.String({ examples: ['BTCUSD_201225'] }),
        unrealizedProfit: Type.String({ examples: ['-0.01612295'] }),
      }),
    ),
  },
  { ref: 'subAccountCOINFuturesPositionRisk' },
)

export type SubAccountCOINFuturesPositionRisk = Static<
  typeof SubAccountCOINFuturesPositionRiskSchema
>

export const ErrorSchema = Type.Object(
  {
    code: Type.Integer({ description: 'Error code' }),
    msg: Type.String({ description: 'Error message', examples: ['error message'] }),
  },
  { ref: 'error' },
)

export type Error = Static<typeof ErrorSchema>

export const GetCrossMargingTransferHistoryTypeParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('ROLL_IN'), Type.Literal('ROLL_OUT')])),
)
export const SpotBNBBurnParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('true'), Type.Literal('false')], { examples: ['true'] }),
  ),
)
export const InterestBNBBurnParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('true'), Type.Literal('false')], { examples: ['false'] }),
  ),
)
export const DepositHistoryParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const WithdrawHistoryParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 0,
          () => 'must be >= 0',
        ),
        (value) => Number(value) <= 6,
        () => 'must be <= 6',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const QueryConvertTransferParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('MAIN'), Type.Literal('CARD')])),
)
export const QuerySubAccountListParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('true'), Type.Literal('false')])),
)
export const AssetParamsSchema = resolver(toStandardSchemaV1(Type.String({ examples: ['BTC'] })))
export const AmountParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const CurrentParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const OptionalCoinParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['BNB'] })),
)
export const CoinParamsSchema = resolver(toStandardSchemaV1(Type.String({ examples: ['BNB'] })))
export const SideParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('SELL'), Type.Literal('BUY')], { examples: ['SELL'] }),
  ),
)
export const OptionalSideParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('SELL'), Type.Literal('BUY')], { examples: ['SELL'] }),
  ),
)
export const PositionSideParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('BOTH'), Type.Literal('LONG'), Type.Literal('SHORT')], {
      examples: ['BOTH'],
    }),
  ),
)
export const SizeParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const SymbolParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['BNBUSDT'] })),
)
export const OptionalSymbolParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['BNBUSDT'] })),
)
export const OptionalAssetParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['BNB'] })),
)
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const Limit50ParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const ListenKeyParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({ examples: ['pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1'] }),
  ),
)
export const FromIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const OffsetParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const OrderIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const OrderListIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const OrigClientOrderIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ListClientOrderIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const NewClientOrderIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StrategyIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const StrategyTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const NewOrderRespTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('ACK'), Type.Literal('RESULT'), Type.Literal('FULL')]),
  ),
)
export const SelfTradePreventionModeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('EXPIRE_TAKER'),
        Type.Literal('EXPIRE_MAKER'),
        Type.Literal('EXPIRE_BOTH'),
        Type.Literal('NONE'),
      ],
      { examples: ['EXPIRE_TAKER'] },
    ),
  ),
)
export const OcoNewOrderRespTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('ACK'), Type.Literal('RESULT'), Type.Literal('FULL')]),
  ),
)
export const StartTimeParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const EndTimeParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const StartTimeReqParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const EndTimeReqParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const CollateralCoinReqParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['BNB'] })),
)
export const CollateralCoinParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['BNB'] })),
)
export const CollateralAmountParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const LoanCoinReqParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['BUSD'] })),
)
export const LoanCoinParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['BUSD'] })),
)
export const LoanAmountParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const PriceParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const OptionalPriceParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const QuantityParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const OptionalQuantityParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const RecvWindowParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const TimestampParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const TimeInForceParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('GTC'), Type.Literal('IOC'), Type.Literal('FOK')], {
      examples: ['GTC'],
    }),
  ),
)
export const TypeParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const OrderTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('LIMIT'),
        Type.Literal('MARKET'),
        Type.Literal('STOP_LOSS'),
        Type.Literal('STOP_LOSS_LIMIT'),
        Type.Literal('TAKE_PROFIT'),
        Type.Literal('TAKE_PROFIT_LIMIT'),
        Type.Literal('LIMIT_MAKER'),
      ],
      { examples: ['LIMIT'] },
    ),
  ),
)
export const UnivTransferTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('MAIN_C2C'),
        Type.Literal('MAIN_UMFUTURE'),
        Type.Literal('MAIN_CMFUTURE'),
        Type.Literal('MAIN_MARGIN'),
        Type.Literal('MAIN_MINING'),
        Type.Literal('C2C_MAIN'),
        Type.Literal('C2C_UMFUTURE'),
        Type.Literal('C2C_MINING'),
        Type.Literal('C2C_MARGIN'),
        Type.Literal('UMFUTURE_MAIN'),
        Type.Literal('UMFUTURE_C2C'),
        Type.Literal('UMFUTURE_MARGIN'),
        Type.Literal('CMFUTURE_MAIN'),
        Type.Literal('CMFUTURE_MARGIN'),
        Type.Literal('MARGIN_MAIN'),
        Type.Literal('MARGIN_UMFUTURE'),
        Type.Literal('MARGIN_CMFUTURE'),
        Type.Literal('MARGIN_MINING'),
        Type.Literal('MARGIN_C2C'),
        Type.Literal('MINING_MAIN'),
        Type.Literal('MINING_UMFUTURE'),
        Type.Literal('MINING_C2C'),
        Type.Literal('MINING_MARGIN'),
        Type.Literal('MAIN_PAY'),
        Type.Literal('PAY_MAIN'),
        Type.Literal('ISOLATEDMARGIN_MARGIN'),
        Type.Literal('MARGIN_ISOLATEDMARGIN'),
        Type.Literal('ISOLATEDMARGIN_ISOLATEDMARGIN'),
      ],
      { examples: ['MAIN_C2C'] },
    ),
  ),
)
export const SignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StopPriceParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const IsIsolatedMarginParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('TRUE'), Type.Literal('FALSE')])),
)
export const TransFromParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('SPOT'), Type.Literal('ISOLATED_MARGIN')], { examples: ['SPOT'] }),
  ),
)
export const OptionalTransFromParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('SPOT'), Type.Literal('ISOLATED_MARGIN')], { examples: ['SPOT'] }),
  ),
)
export const TransToParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('SPOT'), Type.Literal('ISOLATED_MARGIN')], {
      examples: ['ISOLATED_MARGIN'],
    }),
  ),
)
export const OptionalTransToParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('SPOT'), Type.Literal('ISOLATED_MARGIN')], {
      examples: ['ISOLATED_MARGIN'],
    }),
  ),
)
export const SymbolsParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['BTCUSDT,BNBUSDT,ADAUSDT'] })),
)
export const ArraySymbolsParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['["BTCUSDT","BNBBTC"]'] })),
)
export const TickerTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('FULL'), Type.Literal('MINI')], { examples: ['FULL'] }),
  ),
)
export const PermissionsParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ["'SPOT' or ['MARGIN','LEVERAGED']"] })),
)
export const TransactionTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 0,
          () => 'must be >= 0',
        ),
        (value) => Number(value) <= 1,
        () => 'must be <= 1',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const BeginTimeParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const PageParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const RowsParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const QuoteOrderQtyParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const IcebergQtyParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const FlexibleProductStatusParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('ALL'), Type.Literal('SUBSCRIBABLE'), Type.Literal('UNSUBSCRIBABLE')]),
  ),
)
export const OptionalFlexibleProductStatusParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('ALL'), Type.Literal('SUBSCRIBABLE'), Type.Literal('UNSUBSCRIBABLE')]),
  ),
)
export const OptionalFixedAndActivityProductStatusParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('ALL'), Type.Literal('SUBSCRIBABLE'), Type.Literal('UNSUBSCRIBABLE')]),
  ),
)
export const FeaturedParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('ALL'), Type.Literal('TRUE')])),
)
export const FlexibleProductIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FixedAndActivityProjectIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FlexibleProductTypeParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('FAST'), Type.Literal('NORMAL')])),
)
export const FixedAndActivityProductTypeParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('ACTIVITY'), Type.Literal('CUSTOMIZED_FIXED')])),
)
export const SortByParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('START_TIME'),
      Type.Literal('LOT_SIZE'),
      Type.Literal('INTEREST_RATE'),
      Type.Literal('DURATION'),
    ]),
  ),
)
export const IsSortAscParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const ProjectIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LotParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const NeedBtcValuationParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('true'), Type.Literal('false')])),
)
export const LendingTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('DAILY'), Type.Literal('ACTIVITY'), Type.Literal('CUSTOMIZED_FIXED')]),
  ),
)
export const OptionalPositionIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PositionIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PositionStatusParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('HOLDING'), Type.Literal('REDEEMED')])),
)
export const UserNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AlgoParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PageIndexParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const SortParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const SortColumnParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const WorkerStatusParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const StartDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EndDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PageSizeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SmallPageSizeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ConfigIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ToPoolUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const HashRateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const WorkerNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const BlvtTokenNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OptionalBlvtTokenNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PoolIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const OptionalPoolIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const QuoteAssetParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['USDT'] })),
)
export const BaseAssetParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['BUSD'] })),
)
export const QuoteQtyParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const SubAccountEmailParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OptionalSubAccountEmailParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OptionalSubAccountFromEmailParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OptionalSubAccountToEmailParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SubAccountFromEmailParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SubAccountToEmailParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FromSymbolParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['BNBUSDT'] })),
)
export const ToSymbolParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['BNBUSDT'] })),
)
export const IsolatedSymbolParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ArchivedParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SideEffectTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('NO_SIDE_EFFECT'),
      Type.Literal('MARGIN_BUY'),
      Type.Literal('AUTO_REPAY'),
    ]),
  ),
)
export const IntervalParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('1s'),
        Type.Literal('1m'),
        Type.Literal('3m'),
        Type.Literal('5m'),
        Type.Literal('15m'),
        Type.Literal('30m'),
        Type.Literal('1h'),
        Type.Literal('2h'),
        Type.Literal('4h'),
        Type.Literal('6h'),
        Type.Literal('8h'),
        Type.Literal('12h'),
        Type.Literal('1d'),
        Type.Literal('3d'),
        Type.Literal('1w'),
        Type.Literal('1M'),
      ],
      { examples: ['"1m"'] },
    ),
  ),
)
export const CrossMarginAccountTransferTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 1,
          () => 'must be >= 1',
        ),
        (value) => Number(value) <= 2,
        () => 'must be <= 2',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const LimitClientOrderIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LimitStrategyIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const LimitStrategyTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const LimitIcebergQtyParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const StopClientOrderIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StopStrategyIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const StopStrategyTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const OcoStopPriceParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const StopLimitPriceParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const StopIcebergQtyParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const StopLimitTimeInForceParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('GTC'), Type.Literal('FOK'), Type.Literal('IOC')])),
)
export const SubAccountApiKeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IpRestrictParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const ThirdPartyParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const ThirdPartyNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IpAddressParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OptionalIpAddressParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const VipLevelParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const ClientTranIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OptionalTrailingDeltaParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const ProductIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OptionalIsIsolatedParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EmailParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PreventedMatchIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const CancelRestrictionsParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('ONLY_NEW'), Type.Literal('ONLY_PARTIALLY_FILLED')], {
      examples: ['ONLY_NEW'],
    }),
  ),
)
export const NetworkParamsSchema = resolver(toStandardSchemaV1(Type.String({ examples: ['BTC'] })))
export const TargetAssetParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['BTC'] })),
)
export const AutoRepayParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const AutoCompoundPlanParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('NONE'), Type.Literal('STANDARD'), Type.Literal('ADVANCE')]),
  ),
)
export const WorkingTypeParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('LIMIT'), Type.Literal('LIMIT_MAKER')])),
)
export const WorkingSideParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('BUY'), Type.Literal('SELL')])),
)
export const WorkingClientOrderIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const WorkingPriceParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const WorkingQuantityParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const WorkingIcebergQtyParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const WorkingTimeInForceParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('GTC'), Type.Literal('IOC'), Type.Literal('FOK')])),
)
export const PendingTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('LIMIT'),
      Type.Literal('MARKET'),
      Type.Literal('STOP_LOSS'),
      Type.Literal('STOP_LOSS_LIMIT'),
      Type.Literal('TAKE_PROFIT'),
      Type.Literal('TAKE_PROFIT_LIMIT'),
      Type.Literal('LIMIT_MAKER'),
    ]),
  ),
)
export const PendingSideParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('BUY'), Type.Literal('SELL')])),
)
export const PendingClientOrderIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PendingPriceParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const PendingStopPriceParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const PendingTrailingDeltaParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const PendingQuantityParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const PendingIcebergQtyParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const PendingTimeInForceParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('GTC'), Type.Literal('IOC'), Type.Literal('FOK')])),
)
export const PendingAboveTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('LIMIT_MAKER'),
      Type.Literal('STOP_LOSS'),
      Type.Literal('STOP_LOSS_LIMIT'),
    ]),
  ),
)
export const PendingAboveClientOrderIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PendingAbovePriceParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const PendingAboveStopPriceParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const PendingAboveTrailingDeltaParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const PendingAboveIcebergQtyParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const PendingAboveTimeInForceParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('GTC'), Type.Literal('IOC'), Type.Literal('FOK')])),
)
export const PendingBelowTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('LIMIT_MAKER'),
      Type.Literal('STOP_LOSS'),
      Type.Literal('STOP_LOSS_LIMIT'),
    ]),
  ),
)
export const PendingBelowClientOrderIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PendingBelowPriceParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const PendingBelowStopPriceParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const PendingBelowTrailingDeltaParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const PendingBelowIcebergQtyParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
        (value) => Number.isFinite(Number(value)),
        () => 'must be a finite number',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const PendingBelowTimeInForceParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('GTC'), Type.Literal('IOC'), Type.Literal('FOK')])),
)

export const ApiKeyAuthSecurityScheme = {
  name: 'X-MBX-APIKEY',
  in: 'header',
  description: 'Binance Public API Key',
  type: 'apiKey',
}
