import { t, type UnwrapSchema } from 'elysia'
import {
  CanceledMarginOrderDetailSchema,
  MarginOcoOrderSchema,
  MarginOrderDetailSchema,
  MarginOrderResponseAckSchema,
  MarginOrderResponseFullSchema,
  MarginOrderResponseResultSchema,
  MarginTradeSchema,
  RepaymentInfoSchema,
  RepaymentInfo2Schema,
  SnapshotFuturesSchema,
  SnapshotMarginSchema,
  SnapshotSpotSchema,
  SubAccountCOINFuturesDetailsSchema,
  SubAccountCOINFuturesPositionRiskSchema,
  SubAccountCOINFuturesSummarySchema,
  SubAccountUSDTFuturesDetailsSchema,
  SubAccountUSDTFuturesPositionRiskSchema,
  SubAccountUSDTFuturesSummarySchema,
} from '../../components/schemas'

export const SapiModel = {
  getSapiV1MarginBorrowRepayQuery: t.Object({
    asset: t.String({ example: 'BTC' }),
    isolatedSymbol: t.Optional(t.String()),
    txId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    type: t.String(),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MarginBorrowRepayResponse200: t.Object(
    {
      rows: t.Array(
        t.Object({
          isolatedSymbol: t.Optional(
            t.String({ description: 'Isolated symbol, will not be returned for crossed margin' }),
          ),
          amount: t.Optional(t.String({ description: 'Total amount borrowed/repaid' })),
          asset: t.String(),
          interest: t.Optional(t.String({ description: 'Interest repaid' })),
          principal: t.String({ description: 'Principal repaid' }),
          status: t.String({
            description:
              'one of PENDING (pending execution), CONFIRMED (successfully execution), FAILED (execution failed, nothing happened to your account)',
          }),
          timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
          txId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
        }),
      ),
      total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    },
    {
      example: {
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
    },
  ),
  postSapiV1MarginBorrowRepayQuery: t.Object({
    asset: t.String({ example: 'BTC' }),
    isIsolated: t.String(),
    symbol: t.String({ example: 'BNBUSDT' }),
    amount: t.Number({ format: 'double', example: '1.01' }),
    type: t.String(),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1MarginBorrowRepayResponse200: t.Object({
    tranId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 100000001 }),
  }),
  getSapiV1MarginTransferQuery: t.Object({
    asset: t.Optional(t.String({ example: 'BNB' })),
    type: t.Optional(t.UnionEnum(['ROLL_IN', 'ROLL_OUT'], { default: undefined })),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    isolatedSymbol: t.Optional(t.String()),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MarginTransferResponse200: t.Object(
    {
      rows: t.Array(
        t.Object({
          amount: t.String(),
          asset: t.String(),
          status: t.String(),
          timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
          txId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
          type: t.String(),
        }),
      ),
      total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 3 }),
    },
    {
      example: {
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
    },
  ),
  getSapiV1MarginAllAssetsQuery: t.Object({ asset: t.String({ example: 'BTC' }) }),
  getSapiV1MarginAllAssetsResponse200: t.Array(
    t.Object({
      assetFullName: t.String({ example: 'Binance coin' }),
      assetName: t.String({ example: 'BNB' }),
      isBorrowable: t.Boolean(),
      isMortgageable: t.Boolean(),
      userMinBorrow: t.String({ example: '0.00000000' }),
      userMinRepay: t.String({ example: '0.00000000' }),
    }),
  ),
  getSapiV1MarginAllPairsQuery: t.Object({ symbol: t.String({ example: 'BNBUSDT' }) }),
  getSapiV1MarginAllPairsResponse200: t.Array(
    t.Object({
      base: t.String({ example: 'BNB' }),
      id: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 351637150141315840 }),
      isBuyAllowed: t.Boolean(),
      isMarginTrade: t.Boolean(),
      isSellAllowed: t.Boolean(),
      quote: t.String({ example: 'BTC' }),
      symbol: t.String({ example: 'BNBBTC' }),
    }),
  ),
  getSapiV1MarginPriceIndexQuery: t.Object({ symbol: t.String({ example: 'BNBUSDT' }) }),
  getSapiV1MarginPriceIndexResponse200: t.Object({
    calcTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1562046418000 }),
    price: t.String({ example: '0.00333930' }),
    symbol: t.String({ example: 'BNBBTC' }),
  }),
  getSapiV1MarginOrderQuery: t.Object({
    symbol: t.String({ example: 'BNBUSDT' }),
    isIsolated: t.Optional(t.UnionEnum(['TRUE', 'FALSE'], { default: undefined })),
    orderId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    origClientOrderId: t.Optional(t.String()),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1MarginOrderQuery: t.Object({
    symbol: t.String({ example: 'BNBUSDT' }),
    isIsolated: t.Optional(t.UnionEnum(['TRUE', 'FALSE'], { default: undefined })),
    side: t.UnionEnum(['SELL', 'BUY'], { example: 'SELL', default: undefined }),
    type: t.UnionEnum(
      [
        'LIMIT',
        'MARKET',
        'STOP_LOSS',
        'STOP_LOSS_LIMIT',
        'TAKE_PROFIT',
        'TAKE_PROFIT_LIMIT',
        'LIMIT_MAKER',
      ],
      { example: 'LIMIT', default: undefined },
    ),
    quantity: t.Number({ format: 'double', example: 1 }),
    quoteOrderQty: t.Optional(t.Number({ format: 'double' })),
    price: t.Optional(t.Number({ format: 'double', example: 219 })),
    stopPrice: t.Optional(t.Number({ format: 'double', example: 221.01 })),
    newClientOrderId: t.Optional(t.String()),
    icebergQty: t.Optional(t.Number({ format: 'double' })),
    newOrderRespType: t.Optional(t.UnionEnum(['ACK', 'RESULT', 'FULL'], { default: undefined })),
    sideEffectType: t.Optional(
      t.UnionEnum(['NO_SIDE_EFFECT', 'MARGIN_BUY', 'AUTO_REPAY'], { default: undefined }),
    ),
    timeInForce: t.Optional(
      t.UnionEnum(['GTC', 'IOC', 'FOK'], { example: 'GTC', default: undefined }),
    ),
    autoRepayAtCancel: t.Boolean({ example: true }),
    selfTradePreventionMode: t.Optional(
      t.UnionEnum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'], {
        example: 'EXPIRE_TAKER',
        default: undefined,
      }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1MarginOrderResponse200: t.Union([
    MarginOrderResponseAckSchema,
    MarginOrderResponseResultSchema,
    MarginOrderResponseFullSchema,
  ]),
  deleteSapiV1MarginOrderQuery: t.Object({
    symbol: t.String({ example: 'BNBUSDT' }),
    isIsolated: t.Optional(t.UnionEnum(['TRUE', 'FALSE'], { default: undefined })),
    orderId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    origClientOrderId: t.Optional(t.String()),
    newClientOrderId: t.Optional(t.String()),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MarginInterestHistoryQuery: t.Object({
    asset: t.Optional(t.String({ example: 'BNB' })),
    isolatedSymbol: t.Optional(t.String()),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    archived: t.Optional(t.String()),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MarginInterestHistoryResponse200: t.Object({
    rows: t.Array(
      t.Object({
        isolatedSymbol: t.String({ example: 'BNBUSDT' }),
        asset: t.String({ example: 'BNB' }),
        interest: t.String({ example: '0.01866667' }),
        interestAccuredTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1566813600,
        }),
        interestRate: t.String({ example: '0.01600000' }),
        principal: t.String({ example: '36.22000000' }),
        type: t.String({ example: 'ON_BORROW' }),
      }),
    ),
    total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
  }),
  getSapiV1MarginForceLiquidationRecQuery: t.Object({
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    isolatedSymbol: t.Optional(t.String()),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MarginForceLiquidationRecResponse200: t.Object(
    {
      rows: t.Array(
        t.Object({
          avgPrice: t.String(),
          executedQty: t.String(),
          orderId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
          price: t.String(),
          qty: t.String(),
          side: t.String(),
          symbol: t.String(),
          timeInForce: t.String(),
          isIsolated: t.Boolean(),
          updatedTime: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
        }),
      ),
      total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    },
    {
      example: {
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
    },
  ),
  getSapiV1MarginAccountQuery: t.Object({
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MarginAccountResponse200: t.Object({
    created: t.Boolean({ example: true }),
    borrowEnabled: t.Boolean({ example: true }),
    marginLevel: t.String({ example: '11.64405625' }),
    collateralMarginLevel: t.String({ example: '3.2' }),
    totalAssetOfBtc: t.String({ example: '6.82728457' }),
    totalLiabilityOfBtc: t.String({ example: '0.58633215' }),
    totalNetAssetOfBtc: t.String({ example: '6.24095242' }),
    TotalCollateralValueInUSDT: t.String({ example: '5.82728457' }),
    tradeEnabled: t.Boolean(),
    transferInEnabled: t.Boolean(),
    transferOutEnabled: t.Boolean(),
    accountType: t.String({ example: 'MARGIN_1' }),
    userAssets: t.Array(
      t.Object({
        asset: t.String({ example: 'BTC' }),
        borrowed: t.String({ example: '0.00000000' }),
        free: t.String({ example: '0.00499500' }),
        interest: t.String({ example: '0.00000000' }),
        locked: t.String({ example: '0.00000000' }),
        netAsset: t.String({ example: '0.00499500' }),
      }),
    ),
  }),
  getSapiV1MarginOpenOrdersQuery: t.Object({
    symbol: t.Optional(t.String({ example: 'BNBUSDT' })),
    isIsolated: t.Optional(t.UnionEnum(['TRUE', 'FALSE'], { default: undefined })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MarginOpenOrdersResponse200: t.Array(MarginOrderDetailSchema),
  deleteSapiV1MarginOpenOrdersQuery: t.Object({
    symbol: t.String({ example: 'BNBUSDT' }),
    isIsolated: t.Optional(t.UnionEnum(['TRUE', 'FALSE'], { default: undefined })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  deleteSapiV1MarginOpenOrdersResponse200: t.Array(
    t.Union([CanceledMarginOrderDetailSchema, MarginOcoOrderSchema]),
  ),
  getSapiV1MarginAllOrdersQuery: t.Object({
    symbol: t.String({ example: 'BNBUSDT' }),
    isIsolated: t.Optional(t.UnionEnum(['TRUE', 'FALSE'], { default: undefined })),
    orderId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 5 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MarginAllOrdersResponse200: t.Array(MarginOrderDetailSchema),
  postSapiV1MarginOrderOcoQuery: t.Object({
    symbol: t.String({ example: 'BNBUSDT' }),
    isIsolated: t.Optional(t.UnionEnum(['TRUE', 'FALSE'], { default: undefined })),
    listClientOrderId: t.Optional(t.String()),
    side: t.UnionEnum(['SELL', 'BUY'], { example: 'SELL', default: undefined }),
    quantity: t.Number({ format: 'double', example: 1 }),
    limitClientOrderId: t.Optional(t.String()),
    price: t.Number({ format: 'double', example: 218 }),
    limitIcebergQty: t.Optional(t.Number({ format: 'double' })),
    stopClientOrderId: t.Optional(t.String()),
    stopPrice: t.Number({ format: 'double', example: 220 }),
    stopLimitPrice: t.Optional(t.Number({ format: 'double' })),
    stopIcebergQty: t.Optional(t.Number({ format: 'double' })),
    stopLimitTimeInForce: t.Optional(t.UnionEnum(['GTC', 'FOK', 'IOC'], { default: undefined })),
    newOrderRespType: t.Optional(t.UnionEnum(['ACK', 'RESULT', 'FULL'], { default: undefined })),
    sideEffectType: t.Optional(
      t.UnionEnum(['NO_SIDE_EFFECT', 'MARGIN_BUY', 'AUTO_REPAY'], { default: undefined }),
    ),
    selfTradePreventionMode: t.Optional(
      t.UnionEnum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'], {
        example: 'EXPIRE_TAKER',
        default: undefined,
      }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1MarginOrderOcoResponse200: t.Object({
    orderListId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 }),
    contingencyType: t.String({ example: 'OCO' }),
    listStatusType: t.String({ example: 'EXEC_STARTED' }),
    listOrderStatus: t.String({ example: 'EXECUTING' }),
    listClientOrderId: t.String({ example: 'JYVpp3F0f5CAG15DhtrqLp' }),
    transactionTime: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1563417480525,
    }),
    symbol: t.String({ example: 'LTCBTC' }),
    marginBuyBorrowAmount: t.String({
      example: '5',
      description: 'will not return if no margin trade happens',
    }),
    marginBuyBorrowAsset: t.String({
      example: 'BTC',
      description: 'will not return if no margin trade happens',
    }),
    isIsolated: t.Boolean({ example: false }),
    orders: t.Array(
      t.Object({
        symbol: t.String(),
        orderId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
        clientOrderId: t.String(),
      }),
      {
        example: [
          { symbol: 'LTCBTC', orderId: 2, clientOrderId: 'Kk7sqHb9J6mJWTMDVW7Vos' },
          { symbol: 'LTCBTC', orderId: 3, clientOrderId: 'xTXKaGYd4bluPVp78IVRvl' },
        ],
      },
    ),
    orderReports: t.Array(
      t.Object({
        symbol: t.String(),
        orderId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
        orderListId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
        clientOrderId: t.String(),
        transactTime: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
        price: t.String(),
        origQty: t.String(),
        executedQty: t.String(),
        cummulativeQuoteQty: t.String(),
        status: t.String(),
        timeInForce: t.String(),
        type: t.String(),
        side: t.String(),
        stopPrice: t.String(),
      }),
      {
        example: [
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
      },
    ),
  }),
  getSapiV1MarginOrderListQuery: t.Object({
    isIsolated: t.Optional(t.UnionEnum(['TRUE', 'FALSE'], { default: undefined })),
    symbol: t.Optional(t.String()),
    orderListId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    origClientOrderId: t.Optional(t.String()),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MarginOrderListResponse200: t.Object({
    orderListId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 27 }),
    contingencyType: t.String({ example: 'OCO' }),
    listStatusType: t.String({ example: 'EXEC_STARTED' }),
    listOrderStatus: t.String({ example: 'EXECUTING' }),
    listClientOrderId: t.String({ example: 'h2USkA5YQpaXHPIrkd96xE' }),
    transactionTime: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1565245656253,
    }),
    symbol: t.String({ example: 'LTCBTC' }),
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
            { symbol: 'LTCBTC', orderId: 4, clientOrderId: 'qD1gy3kc3Gx0rihm9Y3xwS' },
            { symbol: 'LTCBTC', orderId: 5, clientOrderId: 'ARzZ9I00CPM8i3NhmU9Ega' },
          ],
        },
      ),
    ),
  }),
  deleteSapiV1MarginOrderListQuery: t.Object({
    symbol: t.String({ example: 'BNBUSDT' }),
    isIsolated: t.Optional(t.UnionEnum(['TRUE', 'FALSE'], { default: undefined })),
    orderListId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    listClientOrderId: t.Optional(t.String()),
    newClientOrderId: t.Optional(t.String()),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MarginAllOrderListQuery: t.Object({
    isIsolated: t.Optional(t.UnionEnum(['TRUE', 'FALSE'], { default: undefined })),
    symbol: t.Optional(t.String()),
    fromId: t.Optional(t.String()),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MarginAllOrderListResponse200: t.Array(
    t.Object({
      orderListId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 29 }),
      contingencyType: t.String({ example: 'OCO' }),
      listStatusType: t.String({ example: 'EXEC_STARTED' }),
      listOrderStatus: t.String({ example: 'EXECUTING' }),
      listClientOrderId: t.String({ example: 'amEEAXryFzFwYF1FeRpUoZ' }),
      transactionTime: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1565245913483,
      }),
      symbol: t.String({ example: 'LTCBTC' }),
      isIsolated: t.Boolean(),
      orders: t.Array(
        t.Object(
          {
            symbol: t.String(),
            orderId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
            clientOrderId: t.String(),
          },
          {
            example: [
              { symbol: 'LTCBTC', orderId: 4, clientOrderId: 'oD7aesZqjEGlZrbtRpy5zB' },
              { symbol: 'LTCBTC', orderId: 5, clientOrderId: 'Jr1h6xirOxgeJOUuYQS7V3' },
            ],
          },
        ),
      ),
    }),
  ),
  getSapiV1MarginOpenOrderListQuery: t.Object({
    isIsolated: t.Optional(t.UnionEnum(['TRUE', 'FALSE'], { default: undefined })),
    symbol: t.Optional(t.String()),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MarginOpenOrderListResponse200: t.Array(
    t.Object({
      orderListId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 31 }),
      contingencyType: t.String({ example: 'OCO' }),
      listStatusType: t.String({ example: 'EXEC_STARTED' }),
      listOrderStatus: t.String({ example: 'EXECUTING' }),
      listClientOrderId: t.String({ example: 'wuB13fmulKj3YjdqWEcsnp' }),
      transactionTime: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1565246080644,
      }),
      symbol: t.String({ example: 'LTCBTC' }),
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
              { symbol: 'LTCBTC', orderId: 4, clientOrderId: 'r3EH2N76dHfLoSZWIUw1bT' },
              { symbol: 'LTCBTC', orderId: 5, clientOrderId: 'Cv1SnyPD3qhqpbjpYEHbd2' },
            ],
          },
        ),
      ),
    }),
  ),
  getSapiV1MarginMyTradesQuery: t.Object({
    symbol: t.String({ example: 'BNBUSDT' }),
    isIsolated: t.Optional(t.UnionEnum(['TRUE', 'FALSE'], { default: undefined })),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    fromId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 5 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MarginMyTradesResponse200: t.Array(MarginTradeSchema),
  getSapiV1MarginMaxBorrowableQuery: t.Object({
    asset: t.String({ example: 'BTC' }),
    isolatedSymbol: t.Optional(t.String()),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MarginMaxBorrowableResponse200: t.Object({
    amount: t.String({
      example: '1.69248805',
      description: "account's currently max borrowable amount with sufficient system availability",
    }),
    borrowLimit: t.String({
      example: '60',
      description: 'max borrowable amount limited by the account level',
    }),
  }),
  getSapiV1MarginMaxTransferableQuery: t.Object({
    asset: t.String({ example: 'BTC' }),
    isolatedSymbol: t.Optional(t.String()),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MarginMaxTransferableResponse200: t.Object(
    {
      amount: t.String({
        description:
          "Account's currently max borrowable amount with sufficient system availability",
      }),
      borrowLimit: t.String({ description: 'Max borrowable amount limited by the account level' }),
    },
    { example: { amount: '1.69248805', borrowLimit: '60' } },
  ),
  getSapiV1MarginTradeCoeffQuery: t.Object({
    email: t.String({ example: 'me@email.com' }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MarginTradeCoeffResponse200: t.Object({
    normalBar: t.Optional(
      t.String({
        example: '1.5',
        description:
          "Account's currently max borrowable amount with sufficient system availability",
      }),
    ),
    marginCallBar: t.Optional(
      t.String({
        example: '1.3',
        description: 'Max borrowable amount limited by the account level',
      }),
    ),
    forceLiquidationBar: t.Optional(
      t.String({ example: '1.1', description: 'Liquidation Margin Ratio' }),
    ),
  }),
  getSapiV1MarginIsolatedAccountQuery: t.Object({
    symbols: t.Optional(t.String({ example: 'BTCUSDT,BNBUSDT,ADAUSDT' })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1MarginIsolatedAccountQuery: t.Object({
    symbol: t.String({ example: 'BNBUSDT' }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1MarginIsolatedAccountResponse200: t.Object({
    success: t.Boolean(),
    symbol: t.String({ example: 'BTCUSDT' }),
  }),
  deleteSapiV1MarginIsolatedAccountQuery: t.Object({
    symbol: t.String({ example: 'BNBUSDT' }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  deleteSapiV1MarginIsolatedAccountResponse200: t.Object({
    success: t.Boolean(),
    symbol: t.String({ example: 'BTCUSDT' }),
  }),
  getSapiV1MarginIsolatedAccountLimitQuery: t.Object({
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MarginIsolatedAccountLimitResponse200: t.Object({
    enabledAccount: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5 }),
    maxAccount: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 20 }),
  }),
  getSapiV1MarginIsolatedAllPairsQuery: t.Object({
    symbol: t.String({ example: 'BNBUSDT' }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MarginIsolatedAllPairsResponse200: t.Array(
    t.Object({
      symbol: t.String({ example: 'BTCUSDT' }),
      base: t.String({ example: 'BTC' }),
      quote: t.String({ example: 'USDT' }),
      isMarginTrade: t.Boolean(),
      isBuyAllowed: t.Boolean(),
      isSellAllowed: t.Boolean(),
    }),
  ),
  getSapiV1BnbBurnQuery: t.Object({
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1BnbBurnQuery: t.Object({
    spotBNBBurn: t.Optional(
      t.UnionEnum(['true', 'false'], { example: 'true', default: undefined }),
    ),
    interestBNBBurn: t.Optional(
      t.UnionEnum(['true', 'false'], { example: 'false', default: undefined }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MarginInterestRateHistoryQuery: t.Object({
    asset: t.String({ example: 'BTC' }),
    vipLevel: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MarginInterestRateHistoryResponse200: t.Array(
    t.Object({
      asset: t.String({ example: 'BTC' }),
      dailyInterestRate: t.String({ example: '0.00025000' }),
      timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1611544731000 }),
      vipLevel: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
      }),
    }),
  ),
  getSapiV1MarginCrossMarginDataQuery: t.Object({
    vipLevel: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    coin: t.Optional(t.String({ example: 'BNB' })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MarginCrossMarginDataResponse200: t.Array(
    t.Object({
      vipLevel: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 0,
      }),
      coin: t.String({ example: 'BTC' }),
      transferIn: t.Boolean(),
      borrowable: t.Boolean(),
      dailyInterest: t.String({ example: '0.00026125' }),
      yearlyInterest: t.String({ example: '0.0953' }),
      borrowLimit: t.String({ example: '180' }),
      marginablePairs: t.Array(t.String(), { example: ['BNBBTC', 'TRXBTC', 'ETHBTC', 'BTCUSDT'] }),
    }),
  ),
  getSapiV1MarginIsolatedMarginDataQuery: t.Object({
    vipLevel: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    symbol: t.Optional(t.String({ example: 'BNBUSDT' })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MarginIsolatedMarginDataResponse200: t.Array(
    t.Object({
      vipLevel: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 0 }),
      ),
      symbol: t.Optional(t.String({ example: 'BTCUSDT' })),
      leverage: t.Optional(t.String({ example: '10' })),
      data: t.Optional(
        t.Array(
          t.Object({
            coin: t.Optional(t.String()),
            dailyInterest: t.Optional(t.String()),
            borrowLimit: t.Optional(t.String()),
          }),
          {
            example: [
              { coin: 'BTC', dailyInterest: '0.00026125', borrowLimit: '270' },
              { coin: 'USDT', dailyInterest: '0.000475', borrowLimit: '2100000' },
            ],
          },
        ),
      ),
    }),
  ),
  getSapiV1MarginIsolatedMarginTierQuery: t.Object({
    symbol: t.String({ example: 'BNBUSDT' }),
    tier: t.Optional(t.String({ example: 1 })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MarginIsolatedMarginTierResponse200: t.Array(
    t.Object({
      symbol: t.Optional(t.String({ example: 'BTCUSDT' })),
      tier: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
      ),
      effectiveMultiple: t.Optional(t.String({ example: '10' })),
      initialRiskRatio: t.Optional(t.String({ example: '1.111' })),
      liquidationRiskRatio: t.Optional(t.String({ example: '1.05' })),
      baseAssetMaxBorrowable: t.Optional(t.String({ example: '9' })),
      quoteAssetMaxBorrowable: t.Optional(t.String({ example: '70000' })),
    }),
  ),
  getSapiV1MarginRateLimitOrderQuery: t.Object({
    isIsolated: t.Optional(t.String()),
    symbol: t.Optional(t.String()),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MarginRateLimitOrderResponse200: t.Array(
    t.Object({
      rateLimitType: t.String({ example: 'ORDERS' }),
      interval: t.String({ example: 'SECOND' }),
      intervalNum: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 10 }),
      limit: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 10000 }),
      count: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 }),
    }),
  ),
  getSapiV1MarginCrossMarginCollateralRatioResponse200: t.Array(
    t.Object({
      collaterals: t.Array(
        t.Object({
          minUsdValue: t.String({ example: '0' }),
          maxUsdValue: t.String({ example: '13000000' }),
          discountRate: t.String({ example: '1' }),
        }),
      ),
      assetNames: t.Array(t.String({ example: 'BNX' })),
    }),
  ),
  getSapiV1MarginExchangeSmallLiabilityQuery: t.Object({
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MarginExchangeSmallLiabilityResponse200: t.Array(
    t.Object({
      asset: t.String({ example: 'ETH' }),
      interest: t.String({ example: '0.00083334' }),
      principal: t.String({ example: '0.001' }),
      liabilityAsset: t.String({ example: 'USDT' }),
      liabilityQty: t.Number({ format: 'float', example: 0.3552 }),
    }),
  ),
  getSapiV1MarginExchangeSmallLiabilityHistoryQuery: t.Object({
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MarginExchangeSmallLiabilityHistoryResponse200: t.Object({
    total: t.Integer({ maximum: 9007199254740991, example: 1 }),
    rows: t.Array(
      t.Object({
        asset: t.String({ example: 'ETH' }),
        amount: t.String({ example: '0.00083434' }),
        targetAsset: t.String({ example: 'BUSD' }),
        targetAmount: t.String({ example: '1.37576819' }),
        bizType: t.String({ example: 'EXCHANGE_SMALL_LIABILITY' }),
        timestamp: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1672801339253,
        }),
      }),
    ),
  }),
  getSapiV1MarginNextHourlyInterestRateQuery: t.Object({
    assets: t.Optional(t.String({ example: 'BTC,ETH' })),
    isIsolated: t.Optional(t.UnionEnum(['TRUE', 'FALSE'], { example: 'TRUE', default: undefined })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MarginNextHourlyInterestRateResponse200: t.Array(
    t.Object({
      asset: t.String({ example: 'BTC' }),
      nextHourlyInterestRate: t.String({ example: '0.00000571' }),
    }),
  ),
  getSapiV1MarginCapitalFlowQuery: t.Object({
    asset: t.Optional(t.String({ example: 'BNB' })),
    symbol: t.Optional(t.String({ example: 'BTCUSDT' })),
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    fromId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MarginCapitalFlowResponse200: t.Array(
    t.Object({
      id: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 123456 }),
      tranId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 123123 }),
      timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1691116657000 }),
      asset: t.String({ example: 'USDT' }),
      symbol: t.String({ example: 'BTCUSDT' }),
      type: t.String({ example: 'BORROW' }),
      amount: t.String({ example: '101' }),
    }),
  ),
  getSapiV1MarginDelistScheduleQuery: t.Object({
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MarginDelistScheduleResponse200: t.Array(
    t.Object({
      delistTime: t.Optional(
        t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1686161202000 }),
      ),
      crossMarginAssets: t.Optional(t.Array(t.String({ example: 'BTC' }))),
      isolatedMarginSymbols: t.Optional(t.Array(t.String({ example: 'BNBUSDT' }))),
    }),
  ),
  getSapiV1MarginAvailableInventoryQuery: t.Object({
    type: t.UnionEnum(['MARGIN', 'ISOLATED'], { default: undefined }),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MarginAvailableInventoryResponse200: t.Object({
    assets: t.Object({
      MATIC: t.String({ example: '100000000' }),
      STPT: t.String({ example: '100000000' }),
      TVK: t.String({ example: '100000000' }),
      SHIB: t.String({ example: '97409653' }),
    }),
    updateTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1699272487 }),
  }),
  postSapiV1MarginManualLiquidationQuery: t.Object({
    type: t.UnionEnum(['MARGIN', 'ISOLATED'], { default: undefined }),
    symbol: t.Optional(t.String({ example: 'BTCUSDT' })),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1MarginManualLiquidationResponse200: t.Array(
    t.Object({
      asset: t.String({ example: 'ETH' }),
      interest: t.String({ example: '0.00083334' }),
      principal: t.String({ example: '0.001' }),
      liabilityAsset: t.String({ example: 'USDT' }),
      liabilityQty: t.Number({ format: 'float', example: 0.3552 }),
    }),
  ),
  postSapiV1MarginOrderOtoQuery: t.Object({
    symbol: t.String({ example: 'BNBUSDT' }),
    isIsolated: t.Optional(t.UnionEnum(['TRUE', 'FALSE'], { default: undefined })),
    listClientOrderId: t.Optional(t.String()),
    newOrderRespType: t.Optional(t.UnionEnum(['ACK', 'RESULT', 'FULL'], { default: undefined })),
    sideEffectType: t.Optional(
      t.UnionEnum(['NO_SIDE_EFFECT', 'MARGIN_BUY'], { default: undefined }),
    ),
    selfTradePreventionMode: t.Optional(
      t.UnionEnum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'], {
        example: 'EXPIRE_TAKER',
        default: undefined,
      }),
    ),
    autoRepayAtCancel: t.Optional(t.Boolean({ example: true })),
    workingType: t.UnionEnum(['LIMIT', 'LIMIT_MAKER'], { default: undefined }),
    workingSide: t.UnionEnum(['BUY', 'SELL'], { default: undefined }),
    workingClientOrderId: t.Optional(t.String()),
    workingPrice: t.Number({ format: 'double' }),
    workingQuantity: t.Number({ format: 'double' }),
    workingIcebergQty: t.Number({ format: 'double' }),
    workingTimeInForce: t.Optional(t.UnionEnum(['GTC', 'IOC', 'FOK'], { default: undefined })),
    pendingType: t.UnionEnum(
      [
        'LIMIT',
        'MARKET',
        'STOP_LOSS',
        'STOP_LOSS_LIMIT',
        'TAKE_PROFIT',
        'TAKE_PROFIT_LIMIT',
        'LIMIT_MAKER',
      ],
      { default: undefined },
    ),
    pendingSide: t.UnionEnum(['BUY', 'SELL'], { default: undefined }),
    pendingClientOrderId: t.Optional(t.String()),
    pendingPrice: t.Optional(t.Number({ format: 'double' })),
    pendingStopPrice: t.Optional(t.Number({ format: 'double' })),
    pendingTrailingDelta: t.Optional(t.Number({ format: 'double' })),
    pendingQuantity: t.Number({ format: 'double' }),
    pendingIcebergQty: t.Optional(t.Number({ format: 'double' })),
    pendingTimeInForce: t.Optional(t.UnionEnum(['GTC', 'IOC', 'FOK'], { default: undefined })),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1MarginOrderOtoResponse200: t.Object({
    orderListId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 13551 }),
    contingencyType: t.String({ example: 'OTO' }),
    listStatusType: t.String({ example: 'EXEC_STARTED' }),
    listOrderStatus: t.String({ example: 'EXECUTING' }),
    listClientOrderId: t.String({ example: 'JDuOrsu0Ge8GTyvx8J7VTD' }),
    transactionTime: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1725521998054,
    }),
    symbol: t.String({ example: 'BTCUSDT' }),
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
            { symbol: 'BTCUSDT', orderId: 29896699, clientOrderId: 'y8RB6tQEMuHUXybqbtzTxk' },
            { symbol: 'BTCUSDT', orderId: 29896700, clientOrderId: 'dKQEdh5HhXb7Lpp85jz1dQ' },
          ],
        },
      ),
    ),
    orderReports: t.Array(
      t.Object(
        {
          symbol: t.String(),
          orderId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
          orderListId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
          clientOrderId: t.String(),
          transactTime: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
          price: t.String(),
          origQty: t.String(),
          executedQty: t.String(),
          cummulativeQuoteQty: t.String(),
          status: t.String(),
          timeInForce: t.String(),
          type: t.String(),
          side: t.String(),
          selfTradePreventionMode: t.String(),
        },
        {
          example: [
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
        },
      ),
    ),
  }),
  postSapiV1MarginOrderOtocoQuery: t.Object({
    symbol: t.String({ example: 'BNBUSDT' }),
    isIsolated: t.Optional(t.UnionEnum(['TRUE', 'FALSE'], { default: undefined })),
    sideEffectType: t.Optional(
      t.UnionEnum(['NO_SIDE_EFFECT', 'MARGIN_BUY'], { default: undefined }),
    ),
    autoRepayAtCancel: t.Optional(t.Boolean({ example: true })),
    listClientOrderId: t.Optional(t.String()),
    newOrderRespType: t.Optional(t.UnionEnum(['ACK', 'RESULT', 'FULL'], { default: undefined })),
    selfTradePreventionMode: t.Optional(
      t.UnionEnum(['EXPIRE_TAKER', 'EXPIRE_MAKER', 'EXPIRE_BOTH', 'NONE'], {
        example: 'EXPIRE_TAKER',
        default: undefined,
      }),
    ),
    workingType: t.UnionEnum(['LIMIT', 'LIMIT_MAKER'], { default: undefined }),
    workingSide: t.UnionEnum(['BUY', 'SELL'], { default: undefined }),
    workingClientOrderId: t.Optional(t.String()),
    workingPrice: t.Number({ format: 'double' }),
    workingQuantity: t.Number({ format: 'double' }),
    workingIcebergQty: t.Number({ format: 'double' }),
    workingTimeInForce: t.Optional(t.UnionEnum(['GTC', 'IOC', 'FOK'], { default: undefined })),
    pendingSide: t.UnionEnum(['BUY', 'SELL'], { default: undefined }),
    pendingQuantity: t.Number({ format: 'double' }),
    pendingAboveType: t.UnionEnum(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT'], {
      default: undefined,
    }),
    pendingAboveClientOrderId: t.Optional(t.String()),
    pendingAbovePrice: t.Optional(t.Number({ format: 'double' })),
    pendingAboveStopPrice: t.Optional(t.Number({ format: 'double' })),
    pendingAboveTrailingDelta: t.Optional(t.Number({ format: 'double' })),
    pendingAboveIcebergQty: t.Optional(t.Number({ format: 'double' })),
    pendingAboveTimeInForce: t.Optional(t.UnionEnum(['GTC', 'IOC', 'FOK'], { default: undefined })),
    pendingBelowType: t.Optional(
      t.UnionEnum(['LIMIT_MAKER', 'STOP_LOSS', 'STOP_LOSS_LIMIT'], { default: undefined }),
    ),
    pendingBelowClientOrderId: t.Optional(t.String()),
    pendingBelowPrice: t.Optional(t.Number({ format: 'double' })),
    pendingBelowStopPrice: t.Optional(t.Number({ format: 'double' })),
    pendingBelowTrailingDelta: t.Optional(t.Number({ format: 'double' })),
    pendingBelowIcebergQty: t.Optional(t.Number({ format: 'double' })),
    pendingBelowTimeInForce: t.Optional(t.UnionEnum(['GTC', 'IOC', 'FOK'], { default: undefined })),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1MarginOrderOtocoResponse200: t.Object({
    orderListId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 13551 }),
    contingencyType: t.String({ example: 'OTOCO' }),
    listStatusType: t.String({ example: 'EXEC_STARTED' }),
    listOrderStatus: t.String({ example: 'EXECUTING' }),
    listClientOrderId: t.String({ example: 'u2AUo48LLef5qVenRtwJZy' }),
    transactionTime: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1725521881300,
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
            { symbol: 'BNBUSDT', orderId: 28282534, clientOrderId: 'IfYDxvrZI4kiyqYpRH13iI' },
            { symbol: 'BNBUSDT', orderId: 28282535, clientOrderId: '0HCSsPRxVfW8BkTUy9z4np' },
            { symbol: 'BNBUSDT', orderId: 28282536, clientOrderId: 'dypsgdxWnLY75kwT930cbD' },
          ],
        },
      ),
    ),
    orderReports: t.Array(
      t.Object(
        {
          symbol: t.String(),
          orderId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
          orderListId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
          clientOrderId: t.String(),
          transactTime: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
          price: t.String(),
          origQty: t.String(),
          executedQty: t.String(),
          cummulativeQuoteQty: t.String(),
          status: t.String(),
          timeInForce: t.String(),
          type: t.String(),
          side: t.String(),
          selfTradePreventionMode: t.String(),
        },
        {
          example: [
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
        },
      ),
    ),
  }),
  postSapiV1MarginMaxLeverageQuery: t.Object({
    maxLeverage: t.Integer({ maximum: 9007199254740991, example: 3 }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1MarginMaxLeverageResponse200: t.Object({ success: t.Boolean({ example: true }) }),
  getSapiV1MarginLeverageBracketResponse200: t.Array(
    t.Object({
      assetNames: t.Array(t.String({ example: 'BTC' })),
      rank: t.Integer({ maximum: 9007199254740991, example: 1 }),
      brackets: t.Array(
        t.Object({
          leverage: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10 })),
          maxDebt: t.Optional(t.Number({ format: 'double', example: 1000000 })),
          maintenanceMarginRate: t.Optional(t.Number({ format: 'double', example: 0.02 })),
          initialMarginRate: t.Optional(t.Number({ format: 'double', example: 0.1112 })),
          fastNum: t.Optional(t.Number({ format: 'double', example: 60000 })),
        }),
      ),
    }),
  ),
  getSapiV1SystemStatusResponse200: t.Object({
    status: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 0,
      description: '0: normal, 1：system maintenance',
    }),
    msg: t.String({ example: 'normal', description: '"normal", "system_maintenance"' }),
  }),
  getSapiV1CapitalConfigGetallQuery: t.Object({
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1CapitalConfigGetallResponse200: t.Array(
    t.Object({
      coin: t.String({ example: 'BTC' }),
      depositAllEnable: t.Boolean(),
      free: t.String({ example: '0.00000000' }),
      freeze: t.String({ example: '0.00000000' }),
      ipoable: t.String({ example: '0.00000000' }),
      ipoing: t.String({ example: '0.00000000' }),
      isLegalMoney: t.Boolean({ example: false }),
      locked: t.String({ example: '0.00000000' }),
      name: t.String({ example: 'Bitcoin' }),
      networkList: t.Array(
        t.Object({
          addressRegex: t.String({ example: '^(bnb1)[0-9a-z]{38}$' }),
          coin: t.String({ example: 'BTC' }),
          depositDesc: t.String({
            example: 'Wallet Maintenance, Deposit Suspended',
            description: 'shown only when "depositEnable" is false.',
          }),
          depositEnable: t.Boolean({ example: false }),
          isDefault: t.Boolean({ example: false }),
          memoRegex: t.String({ example: '^[0-9A-Za-z\\-_]{1,120}$' }),
          minConfirm: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1,
            description: 'min number for balance confirmation.',
          }),
          name: t.String({ example: 'BEP2' }),
          network: t.String({ example: 'ETH' }),
          specialTips: t.String({
            example:
              'Both a MEMO and an Address are required to successfully deposit your BEP2-BTCB tokens to Binance.',
          }),
          unLockConfirm: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 0,
            description: 'confirmation number for balance unlock.',
          }),
          withdrawDesc: t.String({
            example: 'Wallet Maintenance, Withdrawal Suspended',
            description: 'shown only when "withdrawEnable" is false',
          }),
          withdrawEnable: t.Boolean({ example: false }),
          withdrawFee: t.String({ example: '0.00000220' }),
          withdrawIntegerMultiple: t.String({ example: '0.00000001' }),
          withdrawMax: t.String({ example: '9999999999.99999999' }),
          withdrawMin: t.String({ example: '0.00000440' }),
          sameAddress: t.Boolean(),
        }),
      ),
      storage: t.String({ example: '0.00000000' }),
      trading: t.Boolean(),
      withdrawAllEnable: t.Boolean(),
      withdrawing: t.String({ example: '0.00000000' }),
    }),
  ),
  getSapiV1AccountSnapshotQuery: t.Object({
    type: t.UnionEnum(['SPOT', 'MARGIN', 'FUTURES'], { default: undefined }),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 7, maximum: 30, default: 7 })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1AccountSnapshotResponse200: t.Union([
    SnapshotSpotSchema,
    SnapshotMarginSchema,
    SnapshotFuturesSchema,
  ]),
  postSapiV1AccountDisableFastWithdrawSwitchQuery: t.Object({
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1AccountDisableFastWithdrawSwitchResponse200: t.Object({}),
  postSapiV1AccountEnableFastWithdrawSwitchQuery: t.Object({
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1AccountEnableFastWithdrawSwitchResponse200: t.Object({}),
  postSapiV1CapitalWithdrawApplyQuery: t.Object({
    coin: t.String({ example: 'BNB' }),
    withdrawOrderId: t.Optional(t.String()),
    network: t.Optional(t.String({ example: 'BTC' })),
    address: t.String(),
    addressTag: t.Optional(t.String()),
    amount: t.Number({ format: 'double', example: '1.01' }),
    transactionFeeFlag: t.Optional(t.Boolean({ default: false })),
    name: t.Optional(t.String()),
    walletType: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1CapitalWithdrawApplyResponse200: t.Object({
    id: t.String({ example: '7213fea8e94b4a5593d507237e5a555b' }),
  }),
  getSapiV1CapitalDepositHisrecQuery: t.Object({
    coin: t.Optional(t.String({ example: 'BNB' })),
    status: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 5 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1CapitalDepositHisrecResponse200: t.Array(
    t.Object({
      amount: t.String({ example: '0.00999800' }),
      coin: t.String({ example: 'PAXG' }),
      network: t.String({ example: 'ETH' }),
      status: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
      address: t.String({ example: '0x788cabe9236ce061e5a892e1a59395a81fc8d62c' }),
      addressTag: t.String({ example: '' }),
      txId: t.String({
        example: '0xaad4654a3234aa6118af9b4b335f5ae81c360b2394721c019b5d1e75328b09f3',
      }),
      insertTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1599621997000 }),
      transferType: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 0,
      }),
      unlockConfirm: t.String({ example: '12/12', description: 'confirm times for unlocking' }),
      confirmTimes: t.String({ example: '12/12' }),
    }),
  ),
  getSapiV1CapitalWithdrawHistoryQuery: t.Object({
    coin: t.Optional(t.String({ example: 'BNB' })),
    withdrawOrderId: t.Optional(t.String()),
    status: t.Optional(t.Integer({ format: 'int32', minimum: 0, maximum: 6 })),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 5 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1CapitalWithdrawHistoryResponse200: t.Array(
    t.Object({
      address: t.String({ example: '0x94df8b352de7f46f64b01d3666bf6e936e44ce60' }),
      amount: t.String({ example: '8.91000000' }),
      applyTime: t.String({ example: '2019-10-12 11:12:02' }),
      coin: t.String({ example: 'USDT' }),
      id: t.String({ example: 'b6ae22b3aa844210a7041aee7589627c' }),
      withdrawOrderId: t.String({
        example: 'WITHDRAWtest123',
        description: "will not be returned if there's no withdrawOrderId for this withdraw.",
      }),
      network: t.String({ example: 'ETH' }),
      transferType: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 0,
        description: '1 for internal transfer, 0 for external transfer',
      }),
      status: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 6 }),
      transactionFee: t.String({ example: '0.004' }),
      confirmNo: t.Optional(
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 3 }),
      ),
      info: t.Optional(
        t.String({
          example: 'The address is not valid. Please confirm with the recipient',
          description: 'Reason for withdrawal failure',
        }),
      ),
      txId: t.String({
        example: '0xb5ef8c13b968a406cc62a93a8bd80f9e9a906ef1b3fcf20a2e48573c17659268',
      }),
    }),
  ),
  getSapiV1CapitalDepositAddressQuery: t.Object({
    coin: t.String({ example: 'BNB' }),
    network: t.Optional(t.String({ example: 'BTC' })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1CapitalDepositAddressResponse200: t.Object({
    address: t.String({ example: '1HPn8Rx2y6nNSfagQBKy27GB99Vbzg89wv' }),
    coin: t.String({ example: 'BTC' }),
    tag: t.String({ example: '' }),
    url: t.String({ example: 'https://btc.com/1HPn8Rx2y6nNSfagQBKy27GB99Vbzg89wv' }),
  }),
  getSapiV1AccountStatusQuery: t.Object({
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1AccountStatusResponse200: t.Object({ data: t.String({ example: 'Normal' }) }),
  getSapiV1AccountApiTradingStatusQuery: t.Object({
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1AccountApiTradingStatusResponse200: t.Object({
    data: t.Object({
      isLocked: t.Boolean({ example: false, description: 'API trading function is locked or not' }),
      plannedRecoverTime: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 0,
        description: 'If API trading function is locked, this is the planned recover time',
      }),
      triggerCondition: t.Object({
        GCR: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 150,
          description: 'Number of GTC orders',
        }),
        IFER: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 150,
          description: 'Number of FOK/IOC orders',
        }),
        UFR: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 300,
          description: 'Number of orders',
        }),
      }),
      indicators: t.Object(
        {
          BTCUSDT: t.Array(
            t.Object({
              i: t.String({ example: 'UFR', description: 'Unfilled Ratio (UFR)' }),
              c: t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 20,
                description: 'Count of all orders',
              }),
              v: t.Number({ format: 'float', example: 0.05, description: 'Current UFR value' }),
              t: t.Number({ format: 'float', example: 0.99, description: 'Trigger UFR value' }),
            }),
          ),
        },
        { description: 'The indicators updated every 30 seconds' },
      ),
      updateTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1547630471725 }),
    }),
  }),
  getSapiV1AssetDribbletQuery: t.Object({
    accountType: t.Optional(t.UnionEnum(['SPOT', 'MARGIN'], { default: undefined })),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1AssetDribbletResponse200: t.Object({
    total: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 8,
      description: 'Total counts of exchange',
    }),
    userAssetDribblets: t.Array(
      t.Object({
        operateTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1615985535000,
        }),
        totalTransferedAmount: t.String({
          example: '0.00132256',
          description: 'Total transfered BNB amount for this exchange.',
        }),
        totalServiceChargeAmount: t.String({
          example: '0.00002699',
          description: 'Total service charge amount for this exchange.',
        }),
        transId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 45178372831 }),
        userAssetDribbletDetails: t.Array(
          t.Object({
            transId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 4359321 }),
            serviceChargeAmount: t.String({ example: '0.000009' }),
            amount: t.String({ example: '0.0009' }),
            operateTime: t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 1615985535000,
            }),
            transferedAmount: t.String({ example: '0.000441' }),
            fromAsset: t.String({ example: 'USDT' }),
          }),
        ),
      }),
    ),
  }),
  postSapiV1AssetDustBtcQuery: t.Object({
    accountType: t.Optional(t.UnionEnum(['SPOT', 'MARGIN'], { default: undefined })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1AssetDustBtcResponse200: t.Object({
    details: t.Array(
      t.Object({
        asset: t.String({ example: 'ADA' }),
        assetFullName: t.String({ example: 'ADA' }),
        amountFree: t.String({ example: '6.21', description: 'Convertible amount' }),
        toBTC: t.String({ example: '0.00016848', description: 'BTC amount' }),
        toBNB: t.String({
          example: '0.01777302',
          description: 'BNB amount(Not deducted commission fee',
        }),
        toBNBOffExchange: t.String({
          example: '0.01741756',
          description: 'BNB amount(Deducted commission fee',
        }),
        exchange: t.String({ example: '0.00035546', description: 'Commission fee' }),
      }),
    ),
    totalTransferBtc: t.String({ example: '0.00016848' }),
    totalTransferBNB: t.String({ example: '0.01777302' }),
    dribbletPercentage: t.String({ example: '0.02', description: 'Commission fee' }),
  }),
  postSapiV1AssetDustQuery: t.Object({
    asset: t.Array(t.String()),
    accountType: t.Optional(t.UnionEnum(['SPOT', 'MARGIN'], { default: undefined })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1AssetDustResponse200: t.Object({
    totalServiceCharge: t.String({ example: '0.02102542' }),
    totalTransfered: t.String({ example: '1.05127099' }),
    transferResult: t.Array(
      t.Object({
        amount: t.String({ example: '0.03000000' }),
        fromAsset: t.String({ example: 'ETH' }),
        operateTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1563368549307,
        }),
        serviceChargeAmount: t.String({ example: '0.00500000' }),
        tranId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 2970932918 }),
        transferedAmount: t.String({ example: '0.25000000' }),
      }),
    ),
  }),
  getSapiV1AssetAssetDividendQuery: t.Object({
    asset: t.Optional(t.String({ example: 'BNB' })),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 500, default: 20 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1AssetAssetDividendResponse200: t.Object({
    rows: t.Array(
      t.Object({
        id: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 242006910 }),
        amount: t.String({ example: '10.00000000' }),
        asset: t.String({ example: 'BHFT' }),
        divTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1563189166000 }),
        enInfo: t.String({ example: 'BHFT distribution' }),
        tranId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 2968885920 }),
      }),
    ),
    total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
  }),
  getSapiV1AssetAssetDetailQuery: t.Object({
    asset: t.Optional(t.String({ example: 'BNB' })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1AssetAssetDetailResponse200: t.Object({
    CTR: t.Object({
      minWithdrawAmount: t.String({ example: '70.00000000' }),
      depositStatus: t.Boolean({
        example: false,
        description: "deposit status (false if ALL of networks' are false)",
      }),
      withdrawFee: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 35 }),
      withdrawStatus: t.Boolean({
        description: "withdrawStatus status (false if ALL of networks' are false)",
      }),
      depositTip: t.String({ example: 'Delisted, Deposit Suspended' }),
    }),
  }),
  getSapiV1AssetTradeFeeQuery: t.Object({
    symbol: t.Optional(t.String({ example: 'BNBUSDT' })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1AssetTradeFeeResponse200: t.Array(
    t.Object({
      symbol: t.String({ example: 'ADABNB' }),
      makerCommission: t.String({ example: '0.001' }),
      takerCommission: t.String({ example: '0.001' }),
    }),
  ),
  getSapiV1AssetTransferQuery: t.Object({
    type: t.UnionEnum(
      [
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
      ],
      { example: 'MAIN_C2C', default: undefined },
    ),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    fromSymbol: t.Optional(t.String({ example: 'BNBUSDT' })),
    toSymbol: t.Optional(t.String({ example: 'BNBUSDT' })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1AssetTransferResponse200: t.Object({
    total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    rows: t.Array(
      t.Object({
        asset: t.String({ example: 'USDT' }),
        amount: t.String({ example: '1' }),
        type: t.String({ example: 'MAIN_UMFUTUR' }),
        status: t.String({ example: 'CONFIRMED' }),
        tranId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 11415955596 }),
        timestamp: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1544433328000,
        }),
      }),
    ),
  }),
  postSapiV1AssetTransferQuery: t.Object({
    type: t.UnionEnum(
      [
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
      ],
      { example: 'MAIN_C2C', default: undefined },
    ),
    asset: t.String({ example: 'BTC' }),
    amount: t.Number({ format: 'double', example: '1.01' }),
    fromSymbol: t.Optional(t.String({ example: 'BNBUSDT' })),
    toSymbol: t.Optional(t.String({ example: 'BNBUSDT' })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1AssetTransferResponse200: t.Object({
    tranId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 13526853623 }),
  }),
  postSapiV1AssetGetFundingAssetQuery: t.Object({
    asset: t.Optional(t.String({ example: 'BNB' })),
    needBtcValuation: t.Optional(t.UnionEnum(['true', 'false'], { default: undefined })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1AssetGetFundingAssetResponse200: t.Array(
    t.Object({
      asset: t.String({ example: 'USDT' }),
      free: t.String({ example: '1' }),
      locked: t.String({ example: '0' }),
      freeze: t.String({ example: '0' }),
      withdrawing: t.String({ example: '0' }),
      btcValuation: t.String({ example: '0.00000091' }),
    }),
  ),
  postSapiV3AssetGetUserAssetQuery: t.Object({
    asset: t.Optional(t.String({ example: 'BNB' })),
    needBtcValuation: t.Optional(t.UnionEnum(['true', 'false'], { default: undefined })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV3AssetGetUserAssetResponse200: t.Array(
    t.Object({
      asset: t.String({ example: 'AVAX' }),
      free: t.String({ example: '1' }),
      locked: t.String({ example: '0' }),
      freeze: t.String({ example: '0' }),
      withdrawing: t.String({ example: '0' }),
      ipoable: t.String({ example: '0' }),
      btcValuation: t.String({ example: '0' }),
    }),
  ),
  postSapiV1AssetConvertTransferQuery: t.Object({
    clientTranId: t.String(),
    asset: t.String({ example: 'BTC' }),
    amount: t.Number({ format: 'double', example: '1.01' }),
    targetAsset: t.String({ example: 'BNB' }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1AssetConvertTransferResponse200: t.Object({
    tranId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 118263407119 }),
    status: t.String({ example: 'S' }),
  }),
  getSapiV1AssetConvertTransferQueryByPageQuery: t.Object({
    tranId: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 118263615991 }),
    ),
    asset: t.Optional(t.String({ example: 'BTC' })),
    startTime: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    endTime: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    accountType: t.Optional(t.UnionEnum(['MAIN', 'CARD'], { default: undefined })),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1AssetConvertTransferQueryByPageResponse200: t.Object({
    total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    rows: t.Array(
      t.Object({
        tranId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 118263407119 }),
        type: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 244 }),
        time: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1664442078000 }),
        deductedAsset: t.String({ example: 'BUSD' }),
        deductedAmount: t.String({ example: '1' }),
        targetAsset: t.String({ example: 'USDC' }),
        targetAmount: t.String({ example: '1' }),
        status: t.String({ example: 'S' }),
        accountType: t.String({ example: 'MAIN' }),
      }),
    ),
  }),
  getSapiV1AssetLedgerTransferCloudMiningQueryByPageQuery: t.Object({
    tranId: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 118263615991 }),
    ),
    clientTranId: t.Optional(t.String()),
    asset: t.Optional(t.String({ example: 'BTC' })),
    startTime: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    endTime: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1AssetLedgerTransferCloudMiningQueryByPageResponse200: t.Object({
    total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    rows: t.Array(
      t.Object({
        createTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1667880112000,
        }),
        tranId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 121230610120 }),
        type: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 248 }),
        asset: t.String({ example: 'USDT' }),
        amount: t.String({ example: '1' }),
        status: t.String({ example: 'S' }),
      }),
    ),
  }),
  getSapiV1AccountApiRestrictionsQuery: t.Object({
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1AccountApiRestrictionsResponse200: t.Object({
    ipRestrict: t.Boolean({ example: false }),
    createTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1623840271000 }),
    enableInternalTransfer: t.Boolean({
      description:
        'This option authorizes this key to transfer funds between your master account and your sub account instantly',
    }),
    enableFutures: t.Boolean({
      example: false,
      description:
        'API Key created before your futures account opened does not support futures API service',
    }),
    enablePortfolioMarginTrading: t.Optional(
      t.Boolean({
        example: false,
        description:
          'API Key created before your activate portfolio margin does not support portfolio margin API service',
      }),
    ),
    enableVanillaOptions: t.Boolean({
      example: false,
      description: 'Authorizes this key to Vanilla options trading',
    }),
    permitsUniversalTransfer: t.Boolean({
      description:
        "Authorizes this key to be used for a dedicated universal transfer API to transfer multiple supported currencies. Each business's own transfer API rights are not affected by this authorization",
    }),
    enableReading: t.Boolean({ example: true }),
    enableSpotAndMarginTrading: t.Boolean({ example: false }),
    enableWithdrawals: t.Boolean({
      example: false,
      description:
        'This option allows you to withdraw via API. You must apply the IP Access Restriction filter in order to enable withdrawals',
    }),
    enableMargin: t.Boolean({
      example: false,
      description:
        'This option can be adjusted after the Cross Margin account transfer is completed',
    }),
    tradingAuthorityExpirationTime: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1628985600000,
      description: 'Expiration time for spot and margin trading permission',
    }),
  }),
  getSapiV1CapitalContractConvertibleCoinsResponse200: t.Object({
    convertEnabled: t.Boolean(),
    coins: t.Array(t.String({ example: 'USDC' })),
    exchangeRates: t.Object({
      USDC: t.String({ example: '1' }),
      TUSD: t.String({ example: '1' }),
      USDP: t.String({ example: '1' }),
    }),
  }),
  postSapiV1CapitalContractConvertibleCoinsQuery: t.Object({
    coin: t.String(),
    enable: t.Boolean(),
  }),
  postSapiV1CapitalContractConvertibleCoinsResponse200: t.Object({}),
  postSapiV1SubAccountVirtualSubAccountQuery: t.Object({
    subAccountString: t.String(),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1SubAccountVirtualSubAccountResponse200: t.Object({
    email: t.String({ example: 'addsdd_virtual@aasaixwqnoemail.com' }),
  }),
  getSapiV1SubAccountListQuery: t.Object({
    email: t.Optional(t.String()),
    isFreeze: t.Optional(t.UnionEnum(['true', 'false'], { default: undefined })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1SubAccountListResponse200: t.Object({
    subAccounts: t.Array(
      t.Object({
        email: t.String({ example: 'testsub@gmail.com' }),
        isFreeze: t.Boolean({ example: false }),
        createTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1544433328000,
        }),
        isManagedSubAccount: t.Boolean({ example: false }),
        isAssetManagementSubAccount: t.Boolean({ example: false }),
      }),
    ),
  }),
  getSapiV1SubAccountSubTransferHistoryQuery: t.Object({
    fromEmail: t.Optional(t.String()),
    toEmail: t.Optional(t.String()),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1SubAccountSubTransferHistoryResponse200: t.Array(
    t.Object({
      from: t.String({ example: 'aaa@test.com' }),
      to: t.String({ example: 'bbb@test.com' }),
      asset: t.String({ example: 'BTC' }),
      qty: t.String({ example: 10 }),
      status: t.String({ example: 'SUCCESS' }),
      tranId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 6489943656 }),
      time: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1544433328000 }),
    }),
  ),
  getSapiV1SubAccountFuturesInternalTransferQuery: t.Object({
    email: t.String(),
    futuresType: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 2,
    }),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1SubAccountFuturesInternalTransferResponse200: t.Object({
    success: t.Boolean(),
    futuresType: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 2,
    }),
    transfers: t.Array(
      t.Object({
        from: t.String({ example: 'aaa@test.com' }),
        to: t.String({ example: 'bbb@test.com' }),
        asset: t.String({ example: 'BTC' }),
        qty: t.String({ example: '1' }),
        tranId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 11897001102 }),
        time: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1544433328000 }),
      }),
    ),
  }),
  postSapiV1SubAccountFuturesInternalTransferQuery: t.Object({
    fromEmail: t.String(),
    toEmail: t.String(),
    futuresType: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 2,
    }),
    asset: t.String({ example: 'BTC' }),
    amount: t.Number({ format: 'double', example: '1.01' }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1SubAccountFuturesInternalTransferResponse200: t.Object({
    success: t.Boolean(),
    txnId: t.String({ example: '2934662589' }),
  }),
  getSapiV3SubAccountAssetsQuery: t.Object({
    email: t.String(),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV3SubAccountAssetsResponse200: t.Object({
    balances: t.Array(
      t.Object({
        asset: t.String({ example: 'ADA' }),
        free: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 10000 }),
        locked: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 }),
      }),
    ),
  }),
  getSapiV1SubAccountSpotSummaryQuery: t.Object({
    email: t.Optional(t.String()),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    size: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1SubAccountSpotSummaryResponse200: t.Object({
    totalCount: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
    masterAccountTotalAsset: t.String({ example: '0.23231201' }),
    spotSubUserAssetBtcVoList: t.Array(
      t.Object({
        email: t.String({ example: 'sub123@test.com' }),
        totalAsset: t.String({ example: '9999.00000000' }),
      }),
    ),
  }),
  getSapiV1CapitalDepositSubAddressQuery: t.Object({
    email: t.String(),
    coin: t.String({ example: 'BNB' }),
    network: t.Optional(t.String({ example: 'BTC' })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1CapitalDepositSubAddressResponse200: t.Object({
    address: t.String({ example: 'TDunhSa7jkTNuKrusUTU1MUHtqXoBPKETV' }),
    coin: t.String({ example: 'USDT' }),
    tag: t.String({ example: '' }),
    url: t.String({ example: 'https://tronscan.org/#/address/TDunhSa7jkTNuKrusUTU1MUHtqXoBPKETV' }),
  }),
  getSapiV1CapitalDepositSubHisrecQuery: t.Object({
    email: t.String(),
    coin: t.Optional(t.String({ example: 'BNB' })),
    status: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1CapitalDepositSubHisrecResponse200: t.Array(
    t.Object({
      amount: t.String({ example: '0.00999800' }),
      coin: t.String({ example: 'PAXG' }),
      network: t.String({ example: 'ETH' }),
      status: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
      address: t.String({ example: '0x788cabe9236ce061e5a892e1a59395a81fc8d62c' }),
      addressTag: t.String({ example: '' }),
      txId: t.String({
        example: '0xaad4654a3234aa6118af9b4b335f5ae81c360b2394721c019b5d1e75328b09f3',
      }),
      insertTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1599621997000 }),
      transferType: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 0,
      }),
      confirmTimes: t.String({ example: '12/12' }),
    }),
  ),
  postSapiV1CapitalDepositCreditApplyQuery: t.Object({
    depositId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    txId: t.Optional(t.String()),
    subAccountId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    subUserId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1CapitalDepositCreditApplyResponse200: t.Object({
    code: t.String({ example: '000000' }),
    message: t.String({ example: 'success' }),
    data: t.Boolean({ example: true }),
    success: t.Boolean({ example: true }),
  }),
  getSapiV1AssetWalletBalanceQuery: t.Object({
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1AssetWalletBalanceResponse200: t.Array(
    t.Object({
      activate: t.Boolean({ example: true }),
      balance: t.String({ example: '0' }),
      walletName: t.String({ example: 'Spot' }),
    }),
  ),
  getSapiV1AssetCustodyTransferHistoryQuery: t.Object({
    email: t.String({ example: 'alice@test.com' }),
    startTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1695205406000 }),
    endTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1695205396000 }),
    type: t.Optional(t.String({ example: 'Delegate' })),
    asset: t.String({ example: 'BTC' }),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1AssetCustodyTransferHistoryResponse200: t.Object({
    total: t.Integer({ maximum: 9007199254740991, example: 3316 }),
    rows: t.Array(
      t.Object({
        clientTranId: t.String({ example: '293915932290879488' }),
        transferType: t.String({ example: 'Undelegate' }),
        asset: t.String({ example: 'ETH' }),
        amount: t.String({ example: '1' }),
        time: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1695205406000 }),
      }),
    ),
  }),
  getSapiV1CapitalDepositAddressListQuery: t.Object({
    coin: t.String({ example: 'BTC' }),
    network: t.Optional(t.String({ example: 'BTC' })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1CapitalDepositAddressListResponse200: t.Array(
    t.Object({
      coin: t.String({ example: 'ETH' }),
      address: t.String({ example: '0xD316E95Fd9E8E237Cb11f8200Babbc5D8D177BA4' }),
      isDefault: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
      }),
    }),
  ),
  getSapiV1SpotDelistScheduleQuery: t.Object({
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1SpotDelistScheduleResponse200: t.Array(
    t.Object({
      delistTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1686161202000 }),
      symbol: t.Array(t.String(), { example: ['ADAUSDT', 'BNBUSDT'] }),
    }),
  ),
  getSapiV1CapitalWithdrawAddressListResponse200: t.Array(
    t.Object({
      address: t.String({ example: '0xD316E95Fd9E8E237Cb11f8200Babbc5D8D177BA4' }),
      addressTag: t.String({ example: '101764890' }),
      coin: t.String({ example: 'BNB' }),
      name: t.String({ example: '' }),
      network: t.String({ example: 'BNB' }),
      origin: t.String({ example: '' }),
      originType: t.String({ example: '' }),
      whiteStatus: t.Boolean({ example: true }),
    }),
  ),
  getSapiV1AccountInfoQuery: t.Object({
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1AccountInfoResponse200: t.Object({
    vipLevel: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 0 }),
    isMarginEnabled: t.Boolean({ example: true, description: 'true or false for margin.' }),
    isFutureEnabled: t.Boolean({ example: true, description: 'true or false for futures.' }),
  }),
  getSapiV1SubAccountStatusQuery: t.Object({
    email: t.Optional(t.String()),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1SubAccountStatusResponse200: t.Array(
    t.Object({
      email: t.String({ example: '123@test.com' }),
      isSubUserEnabled: t.Boolean(),
      isUserActive: t.Boolean(),
      insertTime: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1570791523523,
        description: 'sub account create time',
      }),
      isMarginEnabled: t.Boolean(),
      isFutureEnabled: t.Boolean(),
      mobile: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1570791523523,
        description: 'user mobile number',
      }),
    }),
  ),
  postSapiV1SubAccountMarginEnableQuery: t.Object({
    email: t.String(),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1SubAccountMarginEnableResponse200: t.Object({
    email: t.String({ example: '123@test.com' }),
    isMarginEnabled: t.Boolean(),
  }),
  getSapiV1SubAccountMarginAccountQuery: t.Object({
    email: t.String(),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1SubAccountMarginAccountResponse200: t.Object({
    email: t.String({ example: '123@test.com' }),
    marginLevel: t.String({ example: '11.64405625' }),
    totalAssetOfBtc: t.String({ example: '6.82728457' }),
    totalLiabilityOfBtc: t.String({ example: '0.58633215' }),
    totalNetAssetOfBtc: t.String({ example: '6.24095242' }),
    marginTradeCoeffVo: t.Object({
      forceLiquidationBar: t.String({
        example: '1.10000000',
        description: 'Liquidation margin ratio',
      }),
      marginCallBar: t.String({ example: '1.50000000', description: 'Margin call margin ratio' }),
      normalBar: t.String({ example: '2.00000000', description: 'Initial margin ratio' }),
    }),
    marginUserAssetVoList: t.Array(
      t.Object({
        asset: t.String({ example: 'BTC' }),
        borrowed: t.String({ example: '0.00000000' }),
        free: t.String({ example: '0.00499500' }),
        interest: t.String({ example: '0.00000000' }),
        locked: t.String({ example: '0.00000000' }),
        netAsset: t.String({ example: '0.00499500' }),
      }),
    ),
  }),
  getSapiV1SubAccountMarginAccountSummaryQuery: t.Object({
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1SubAccountMarginAccountSummaryResponse200: t.Object({
    totalAssetOfBtc: t.String({ example: '4.33333333' }),
    totalLiabilityOfBtc: t.String({ example: '2.11111112' }),
    totalNetAssetOfBtc: t.String({ example: '2.22222221' }),
    subAccountList: t.Array(
      t.Object({
        email: t.String({ example: '123@test.com' }),
        totalAssetOfBtc: t.String({ example: '2.11111111' }),
        totalLiabilityOfBtc: t.String({ example: '1.11111111' }),
        totalNetAssetOfBtc: t.String({ example: '1.00000000' }),
      }),
    ),
  }),
  postSapiV1SubAccountFuturesEnableQuery: t.Object({
    email: t.String(),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1SubAccountFuturesEnableResponse200: t.Object({
    email: t.String({ example: '123@test.com' }),
    isFuturesEnabled: t.Boolean(),
  }),
  getSapiV1SubAccountFuturesAccountQuery: t.Object({
    email: t.String({ example: 'alice@test.com' }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1SubAccountFuturesAccountResponse200: t.Object({
    email: t.String({ example: 'abc@test.com' }),
    asset: t.String({ example: 'USDT' }),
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
  getSapiV1SubAccountFuturesAccountSummaryQuery: t.Object({
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1SubAccountFuturesAccountSummaryResponse200: t.Object({
    totalInitialMargin: t.String({ example: '9.83137400' }),
    totalMaintenanceMargin: t.String({ example: '0.41568700' }),
    totalMarginBalance: t.String({ example: '23.03235621' }),
    totalOpenOrderInitialMargin: t.String({ example: '9.00000000' }),
    totalPositionInitialMargin: t.String({ example: '0.83137400' }),
    totalUnrealizedProfit: t.String({ example: '0.03219710' }),
    totalWalletBalance: t.String({ example: '22.15879444' }),
    asset: t.String({ example: 'USD' }),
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
        asset: t.String({ example: 'USD' }),
      }),
    ),
  }),
  getSapiV1SubAccountFuturesPositionRiskQuery: t.Object({
    email: t.String(),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1SubAccountFuturesPositionRiskResponse200: t.Array(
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
  postSapiV1SubAccountFuturesTransferQuery: t.Object({
    email: t.String(),
    asset: t.String({ example: 'BTC' }),
    amount: t.Number({ format: 'double', example: '1.01' }),
    type: t.Integer({ format: 'int32', minimum: 1, maximum: 4 }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1SubAccountFuturesTransferResponse200: t.Object({
    txnId: t.String({ example: '2966662589' }),
  }),
  postSapiV1SubAccountMarginTransferQuery: t.Object({
    email: t.String(),
    asset: t.String({ example: 'BTC' }),
    amount: t.Number({ format: 'double', example: '1.01' }),
    type: t.Integer({ format: 'int32', minimum: 1, maximum: 2 }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1SubAccountMarginTransferResponse200: t.Object({
    txnId: t.String({ example: '2966662589' }),
  }),
  postSapiV1SubAccountTransferSubToSubQuery: t.Object({
    toEmail: t.String(),
    asset: t.String({ example: 'BTC' }),
    amount: t.Number({ format: 'double', example: '1.01' }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1SubAccountTransferSubToSubResponse200: t.Object({
    txnId: t.String({ example: '2966662589' }),
  }),
  postSapiV1SubAccountTransferSubToMasterQuery: t.Object({
    asset: t.String({ example: 'BTC' }),
    amount: t.Number({ format: 'double', example: '1.01' }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1SubAccountTransferSubToMasterResponse200: t.Object({
    txnId: t.String({ example: '2966662589' }),
  }),
  getSapiV1SubAccountTransferSubUserHistoryQuery: t.Object({
    asset: t.Optional(t.String({ example: 'BNB' })),
    type: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 5 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1SubAccountTransferSubUserHistoryResponse200: t.Array(
    t.Object({
      counterParty: t.String({ example: 'master' }),
      email: t.String({ example: 'master@test.com' }),
      type: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: '1 for transfer in, 2 for transfer out',
      }),
      asset: t.String({ example: 'BTC' }),
      qty: t.String({ example: '1' }),
      fromAccountType: t.String({ example: 'SPOT' }),
      toAccountType: t.String({ example: 'SPOT' }),
      status: t.String({ example: 'SUCCESS' }),
      tranId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 11798835829 }),
      time: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1544433325000 }),
    }),
  ),
  getSapiV1SubAccountUniversalTransferQuery: t.Object({
    fromEmail: t.Optional(t.String()),
    toEmail: t.Optional(t.String()),
    clientTranId: t.Optional(t.String()),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1SubAccountUniversalTransferResponse200: t.Array(
    t.Object({
      tranId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 11945860693 }),
      fromEmail: t.String({ example: 'master@test.com' }),
      toEmail: t.String({ example: 'subaccount1@test.com' }),
      asset: t.String({ example: 'BTC' }),
      amount: t.String({ example: '0.1' }),
      fromAccountType: t.String({ example: 'SPOT' }),
      toAccountType: t.String({ example: 'COIN_FUTURE' }),
      status: t.String({ example: 'SUCCESS' }),
      createTimeStamp: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1544433325000,
      }),
      clientTranId: t.String({ example: '11945860694' }),
    }),
  ),
  postSapiV1SubAccountUniversalTransferQuery: t.Object({
    fromEmail: t.Optional(t.String()),
    toEmail: t.Optional(t.String()),
    fromAccountType: t.UnionEnum(
      ['SPOT', 'USDT_FUTURE', 'COIN_FUTURE', 'MARGIN', 'ISOLATED_MARGIN'],
      { default: undefined },
    ),
    toAccountType: t.UnionEnum(
      ['SPOT', 'USDT_FUTURE', 'COIN_FUTURE', 'MARGIN', 'ISOLATED_MARGIN'],
      { default: undefined },
    ),
    clientTranId: t.Optional(t.String()),
    symbol: t.Optional(t.String({ example: 'BNBUSDT' })),
    asset: t.String({ example: 'BTC' }),
    amount: t.Number({ format: 'double', example: '1.01' }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1SubAccountUniversalTransferResponse200: t.Object({
    tranId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 11945860693 }),
    clientTranId: t.String({ example: '11945860694' }),
  }),
  getSapiV2SubAccountFuturesAccountQuery: t.Object({
    email: t.String(),
    futuresType: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1,
    }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV2SubAccountFuturesAccountResponse200: t.Union([
    SubAccountUSDTFuturesDetailsSchema,
    SubAccountCOINFuturesDetailsSchema,
  ]),
  getSapiV2SubAccountFuturesAccountSummaryQuery: t.Object({
    futuresType: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1,
    }),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV2SubAccountFuturesAccountSummaryResponse200: t.Union([
    SubAccountUSDTFuturesSummarySchema,
    SubAccountCOINFuturesSummarySchema,
  ]),
  getSapiV2SubAccountFuturesPositionRiskQuery: t.Object({
    email: t.String(),
    futuresType: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1,
    }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV2SubAccountFuturesPositionRiskResponse200: t.Union([
    SubAccountUSDTFuturesPositionRiskSchema,
    SubAccountCOINFuturesPositionRiskSchema,
  ]),
  postSapiV1SubAccountBlvtEnableQuery: t.Object({
    email: t.String(),
    enableBlvt: t.Boolean(),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1SubAccountBlvtEnableResponse200: t.Object({
    email: t.String({ example: '123@test.com' }),
    enableBlvt: t.Boolean(),
  }),
  postSapiV1ManagedSubaccountDepositQuery: t.Object({
    toEmail: t.String(),
    asset: t.String({ example: 'BTC' }),
    amount: t.Number({ format: 'double', example: '1.01' }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1ManagedSubaccountDepositResponse200: t.Object({
    tranId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 66157362489 }),
  }),
  getSapiV1ManagedSubaccountAssetQuery: t.Object({
    email: t.String(),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1ManagedSubaccountAssetResponse200: t.Array(
    t.Object({
      coin: t.String({ example: 'INJ' }),
      name: t.String({ example: 'Injective Protocol' }),
      totalBalance: t.String({ example: '0' }),
      availableBalance: t.String({ example: '0' }),
      inOrder: t.String({ example: '0' }),
      btcValue: t.String({ example: '0' }),
    }),
  ),
  postSapiV1ManagedSubaccountWithdrawQuery: t.Object({
    fromEmail: t.String(),
    asset: t.String({ example: 'BTC' }),
    amount: t.Number({ format: 'double', example: '1.01' }),
    transferDate: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1ManagedSubaccountWithdrawResponse200: t.Object({
    tranId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 66157362489 }),
  }),
  getSapiV1ManagedSubaccountAccountSnapshotQuery: t.Object({
    email: t.String(),
    type: t.String({ example: 'SPOT' }),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1ManagedSubaccountAccountSnapshotResponse200: t.Object({
    code: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 200 }),
    msg: t.String({ example: '' }),
    snapshotVos: t.Array(
      t.Object({
        data: t.Object({
          balances: t.Array(
            t.Object({
              asset: t.String({ example: 'BTC' }),
              free: t.String({ example: '0.09905021' }),
              locked: t.String({ example: '0.00000000' }),
            }),
          ),
          totalAssetOfBtc: t.String({ example: '0.09942700' }),
        }),
        type: t.String({ example: 'spot' }),
        updateTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1576281599000,
        }),
      }),
    ),
  }),
  getSapiV1ManagedSubaccountQueryTransLogForInvestorQuery: t.Object({
    email: t.String(),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 5 }),
    ),
    transfers: t.Optional(t.String({ example: 'FROM' })),
    transferFunctionAccountType: t.Optional(t.String({ example: 'SPOT' })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1ManagedSubaccountQueryTransLogForInvestorResponse200: t.Object({
    count: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 2 }),
    managerSubTransferHistoryVos: t.Array(
      t.Object({
        fromEmail: t.String({ example: 'test_0_virtual@kq3kno9imanagedsub.com' }),
        fromAccountType: t.String({ example: 'SPOT' }),
        toEmail: t.String({ example: 'wdywl0lddakh@test.com' }),
        toAccountType: t.String({ example: 'SPOT' }),
        asset: t.String({ example: 'BNB' }),
        amount: t.String({ example: '0.01' }),
        scheduledData: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1626144956000,
        }),
        createTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1626144956000,
        }),
        status: t.String({ example: 'SUCCESS' }),
        tranId: t.Integer({ maximum: 9007199254740991, example: 91077779 }),
      }),
    ),
  }),
  getSapiV1ManagedSubaccountQueryTransLogForTradeParentQuery: t.Object({
    email: t.String(),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 5 }),
    ),
    transfers: t.Optional(t.String({ example: 'FROM' })),
    transferFunctionAccountType: t.Optional(t.String({ example: 'SPOT' })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1ManagedSubaccountQueryTransLogForTradeParentResponse200: t.Object({
    count: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 2 }),
    managerSubTransferHistoryVos: t.Array(
      t.Object({
        fromEmail: t.String({ example: 'test_0_virtual@kq3kno9imanagedsub.com' }),
        fromAccountType: t.String({ example: 'SPOT' }),
        toEmail: t.String({ example: 'wdywl0lddakh@test.com' }),
        toAccountType: t.String({ example: 'SPOT' }),
        asset: t.String({ example: 'BNB' }),
        amount: t.String({ example: '0.01' }),
        scheduledData: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1626144956000,
        }),
        createTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1626144956000,
        }),
        status: t.String({ example: 'SUCCESS' }),
        tranId: t.Integer({ maximum: 9007199254740991, example: 91077779 }),
      }),
    ),
  }),
  getSapiV1ManagedSubaccountFetchFutureAssetQuery: t.Object({
    email: t.String(),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1ManagedSubaccountFetchFutureAssetResponse200: t.Object({
    code: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 200 }),
    message: t.String({ example: 'OK' }),
    snapshotVos: t.Array(
      t.Object({
        type: t.String({ example: 'FUTURES' }),
        updateTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1626400907000,
        }),
        data: t.Object({
          assets: t.Array(
            t.Object({
              asset: t.String({ example: 'USDT' }),
              marginBalance: t.Number({ format: 'float', example: 100 }),
              walletBalance: t.Number({ format: 'float', example: 100 }),
            }),
          ),
          position: t.Array(
            t.Object({
              symbol: t.String({ example: 'BTCUSDT' }),
              entryPrice: t.Number({ format: 'float', example: 17000 }),
              markPrice: t.Number({ format: 'float', example: 17000 }),
              positionAmt: t.Number({ format: 'float', example: 0.1 }),
            }),
          ),
        }),
      }),
    ),
  }),
  getSapiV1ManagedSubaccountMarginAssetQuery: t.Object({
    email: t.String(),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1ManagedSubaccountMarginAssetResponse200: t.Object({
    marginLevel: t.String({ example: '999' }),
    totalAssetOfBtc: t.String({ example: '0' }),
    totalLiabilityOfBtc: t.String({ example: '0' }),
    totalNetAssetOfBtc: t.String({ example: '0' }),
    userAssets: t.Array(
      t.Object({
        asset: t.String({ example: 'BTC' }),
        borrowed: t.String({ example: '0' }),
        free: t.String({ example: '0' }),
        interest: t.String({ example: '0' }),
        locked: t.String({ example: '0' }),
        netAsset: t.String({ example: '0' }),
      }),
    ),
  }),
  getSapiV1ManagedSubaccountInfoQuery: t.Object({
    email: t.String(),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 5 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1ManagedSubaccountInfoResponse200: t.Object({
    total: t.Integer({ maximum: 9007199254740991, example: 3 }),
    managerSubUserInfoVoList: t.Array(
      t.Object({
        rootUserId: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1000138475670,
        }),
        managersubUserId: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1000137842513,
        }),
        bindParentUserId: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1000138475669,
        }),
        email: t.Optional(t.String({ example: 'test_0_virtual@kq3kno9imanagedsub.com' })),
        insertTimeStamp: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1678435149000,
        }),
        bindParentEmail: t.String({ example: 'wdyw8xsh8pey@test.com' }),
        isSubUserEnabled: t.Boolean({ example: true }),
        isUserActive: t.Boolean({ example: true }),
        isMarginEnabled: t.Boolean({ example: true }),
        isFutureEnabled: t.Boolean({ example: true }),
        isSignedLVTRiskAgreement: t.Boolean({ example: true }),
      }),
    ),
  }),
  getSapiV1ManagedSubaccountDepositAddressQuery: t.Object({
    email: t.String(),
    coin: t.String({ example: 'BNB' }),
    network: t.Optional(t.String({ example: 'BTC' })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1ManagedSubaccountDepositAddressResponse200: t.Object({
    coin: t.String({ example: 'USDT' }),
    address: t.String({ example: '0x206c22d833bb0bb2102da6b7c7d4c3eb14bcf73d' }),
    tag: t.String(),
    url: t.String({
      example: 'https://etherscan.io/address/0x206c22d833bb0bb2102da6b7c7d4c3eb14bcf73d',
    }),
  }),
  getSapiV1ManagedSubaccountQueryTransLogQuery: t.Object({
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 5 }),
    ),
    transfers: t.UnionEnum(['FROM', 'TO'], { default: undefined }),
    transferFunctionAccountType: t.UnionEnum(
      ['SPOT', 'MARGIN', 'ISOLATED_MARGIN', 'USDT_FUTURE', 'COIN_FUTURE'],
      { default: undefined },
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1ManagedSubaccountQueryTransLogResponse200: t.Object({
    count: t.Integer({ maximum: 9007199254740991, example: 2 }),
    managerSubTransferHistoryVos: t.Array(
      t.Object({
        fromEmail: t.String({ example: 'test_0_virtual@kq3kno9imanagedsub.com' }),
        fromAccountType: t.String({ example: 'SPOT' }),
        toEmail: t.String({ example: 'wdywl0lddakh@test.com' }),
        toAccountType: t.String({ example: 'SPOT' }),
        asset: t.String({ example: 'BNB' }),
        amount: t.String({ example: '0.01' }),
        scheduledData: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1679416673000,
        }),
        createTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1679416673000,
        }),
        status: t.String({ example: 'SUCCESS' }),
        tranId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 91077779 }),
      }),
    ),
  }),
  getSapiV1SubAccountSubAccountApiIpRestrictionQuery: t.Object({
    email: t.String(),
    subAccountApiKey: t.String(),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1SubAccountSubAccountApiIpRestrictionResponse200: t.Object({
    ipRestrict: t.String({ example: 'true' }),
    ipList: t.Array(t.String(), { example: ['69.210.67.14', '8.34.21.10'] }),
    updateTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1636369557189 }),
    apiKey: t.String({ example: 'k5V49ldtn4tszj6W3hystegdfvmGbqDzjmkCtpTvC0G74WhK7yd4rfCTo4lShf' }),
  }),
  deleteSapiV1SubAccountSubAccountApiIpRestrictionIpListQuery: t.Object({
    email: t.String(),
    subAccountApiKey: t.String(),
    ipAddress: t.Optional(t.String()),
    thirdPartyName: t.Optional(t.String()),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  deleteSapiV1SubAccountSubAccountApiIpRestrictionIpListResponse200: t.Object({
    ipRestrict: t.String({ example: 'true' }),
    ipList: t.Array(t.String(), { example: ['69.210.67.14', 'thirdPartyName'] }),
    updateTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1636369557189 }),
    apiKey: t.String({ example: 'k5V49ldtn4tszj6W3hystegdfvmGbqDzjmkCtpTvC0G74WhK7yd4rfCTo4lShf' }),
  }),
  getSapiV1SubAccountTransactionStatisticsQuery: t.Object({
    email: t.String(),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1SubAccountTransactionStatisticsResponse200: t.Object({
    recent30BtcTotal: t.String({ example: '0' }),
    recent30BtcFuturesTotal: t.String({ example: '0' }),
    recent30BtcMarginTotal: t.String({ example: '0' }),
    recent30BusdTotal: t.String({ example: '0' }),
    recent30BusdFuturesTotal: t.String({ example: '0' }),
    recent30BusdMarginTotal: t.String({ example: '0' }),
    tradeInfoVos: t.Array(
      t.Object({
        userId: t.Optional(
          t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1000138138384 }),
        ),
        btc: t.Optional(t.Number({ format: 'float', example: 0 })),
        btcFutures: t.Optional(t.Number({ format: 'float', example: 0 })),
        btcMargin: t.Optional(t.Number({ format: 'float', example: 0 })),
        busd: t.Optional(t.Number({ format: 'float', example: 0 })),
        busdFutures: t.Optional(t.Number({ format: 'float', example: 0 })),
        busdMargin: t.Optional(t.Number({ format: 'float', example: 0 })),
        date: t.Optional(
          t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1676851200000 }),
        ),
      }),
    ),
  }),
  postSapiV1SubAccountEoptionsEnableQuery: t.Object({
    email: t.String(),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1SubAccountEoptionsEnableResponse200: t.Object({
    email: t.String({ example: 'alice@test.com' }),
    isEOptionsEnabled: t.Boolean({ example: true }),
  }),
  postSapiV2SubAccountSubAccountApiIpRestrictionQuery: t.Object({
    email: t.String(),
    subAccountApiKey: t.String(),
    status: t.String({ example: '1' }),
    thirdPartyName: t.Optional(t.String()),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV2SubAccountSubAccountApiIpRestrictionResponse200: t.Object({
    status: t.String({ example: '2' }),
    ipList: t.Array(t.String(), { example: ['69.210.67.14', '8.34.21.10', 'thirdPartyName'] }),
    updateTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1636369557189 }),
    apiKey: t.String({ example: 'k5V49ldtn4tszj6W3hystegdfvmGbqDzjmkCtpTvC0G74WhK7yd4rfCTo4lShf' }),
  }),
  getSapiV4SubAccountAssetsQuery: t.Object({
    email: t.String(),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV4SubAccountAssetsResponse200: t.Object({
    balances: t.Array(
      t.Object({
        asset: t.String({ example: 'BNB' }),
        free: t.String({ example: '10000' }),
        locked: t.String({ example: '0' }),
      }),
    ),
  }),
  putSapiV1UserDataStreamQuery: t.Object({
    listenKey: t.Optional(
      t.String({ example: 'pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1' }),
    ),
  }),
  putSapiV1UserDataStreamResponse200: t.Object({}),
  postSapiV1UserDataStreamResponse200: t.Object({
    listenKey: t.String({
      example: 'pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1',
    }),
  }),
  deleteSapiV1UserDataStreamQuery: t.Object({
    listenKey: t.Optional(
      t.String({ example: 'pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1' }),
    ),
  }),
  deleteSapiV1UserDataStreamResponse200: t.Object({}),
  putSapiV1UserDataStreamIsolatedQuery: t.Object({
    listenKey: t.Optional(
      t.String({ example: 'pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1' }),
    ),
  }),
  putSapiV1UserDataStreamIsolatedResponse200: t.Object({}),
  postSapiV1UserDataStreamIsolatedResponse200: t.Object({
    listenKey: t.String({
      example: 'T3ee22BIYuWqmvne0HNq2A2WsFlEtLhvWCtItw6ffhhdmjifQ2tRbuKkTHhr',
    }),
  }),
  deleteSapiV1UserDataStreamIsolatedQuery: t.Object({
    listenKey: t.Optional(
      t.String({ example: 'pqia91ma19a5s61cv6a81va65sdf19v8a65a1a5s61cv6a81va65sdf19v8a65a1' }),
    ),
  }),
  deleteSapiV1UserDataStreamIsolatedResponse200: t.Object({}),
  getSapiV1FiatOrdersQuery: t.Object({
    transactionType: t.Integer({ format: 'int32', minimum: 0, maximum: 1 }),
    beginTime: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1626144956000 }),
    ),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    rows: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 300 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1FiatOrdersResponse200: t.Object({
    code: t.String({ example: '000000' }),
    message: t.String({ example: 'success' }),
    data: t.Array(
      t.Object({
        orderNo: t.String({ example: '7d76d611-0568-4f43-afb6-24cac7767365' }),
        fiatCurrency: t.String({ example: 'BRL' }),
        indicatedAmount: t.String({ example: '10.00' }),
        amount: t.String({ example: '10.00' }),
        totalFee: t.String({ example: '0.00' }),
        method: t.String({ example: 'BankAccount' }),
        status: t.String({
          example: 'Expired',
          description:
            'Processing, Failed, Successful, Finished, Refunding, Refunded, Refund Failed, Order Partial credit Stopped',
        }),
        createTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1626144956000,
        }),
        updateTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1626400907000,
        }),
      }),
    ),
    total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    success: t.Boolean(),
  }),
  getSapiV1FiatPaymentsQuery: t.Object({
    transactionType: t.Integer({ format: 'int32', minimum: 0, maximum: 1 }),
    beginTime: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1626144956000 }),
    ),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    rows: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 300 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1FiatPaymentsResponse200: t.Object({
    code: t.String({ example: '000000' }),
    message: t.String({ example: 'success' }),
    data: t.Array(
      t.Object({
        orderNo: t.String({ example: '353fca443f06466db0c4dc89f94f027a' }),
        sourceAmount: t.String({ example: '20.00', description: 'Fiat trade amount' }),
        fiatCurrency: t.String({ example: 'EUR', description: 'Fiat token' }),
        obtainAmount: t.String({ example: '4.462', description: 'Crypto trade amount' }),
        cryptoCurrency: t.String({ example: 'LUNA', description: 'Crypto token' }),
        totalFee: t.String({ example: '0.2', description: 'Trade fee' }),
        price: t.String({ example: '4.437472' }),
        status: t.String({
          example: 'Failed',
          description: 'Processing, Completed, Failed, Refunded',
        }),
        createTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1624529919000,
        }),
        updateTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1624529919000,
        }),
      }),
    ),
    total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    success: t.Boolean(),
  }),
  getSapiV1LendingProjectListQuery: t.Object({
    asset: t.Optional(t.String({ example: 'BNB' })),
    type: t.UnionEnum(['ACTIVITY', 'CUSTOMIZED_FIXED'], { default: undefined }),
    status: t.Optional(
      t.UnionEnum(['ALL', 'SUBSCRIBABLE', 'UNSUBSCRIBABLE'], { default: undefined }),
    ),
    isSortAsc: t.Optional(t.Boolean()),
    sortBy: t.Optional(
      t.UnionEnum(['START_TIME', 'LOT_SIZE', 'INTEREST_RATE', 'DURATION'], { default: undefined }),
    ),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1LendingProjectListResponse200: t.Array(
    t.Object({
      asset: t.String({ example: 'USDT' }),
      displayPriority: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
      duration: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 90 }),
      interestPerLot: t.String({ example: '1.35810000' }),
      interestRate: t.String({ example: '0.05510000' }),
      lotSize: t.String({ example: '100.00000000' }),
      lotsLowLimit: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
      lotsPurchased: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 74155 }),
      lotsUpLimit: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 80000 }),
      maxLotsPerUser: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 2000 }),
      needKyc: t.Boolean(),
      projectId: t.String({ example: 'CUSDT90DAYSS001' }),
      projectName: t.String({ example: 'USDT' }),
      status: t.String({ example: 'PURCHASING' }),
      type: t.String({ example: 'CUSTOMIZED_FIXED' }),
      withAreaLimitation: t.Boolean(),
    }),
  ),
  postSapiV1LendingCustomizedFixedPurchaseQuery: t.Object({
    projectId: t.String(),
    lot: t.String(),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1LendingCustomizedFixedPurchaseResponse200: t.Object({
    purchaseId: t.String({ example: '18356' }),
  }),
  getSapiV1LendingProjectPositionListQuery: t.Object({
    asset: t.String({ example: 'BTC' }),
    projectId: t.Optional(t.String()),
    status: t.Optional(
      t.UnionEnum(['ALL', 'SUBSCRIBABLE', 'UNSUBSCRIBABLE'], { default: undefined }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1LendingProjectPositionListResponse200: t.Array(
    t.Object({
      asset: t.String({ example: 'USDT' }),
      canTransfer: t.Boolean(),
      createTimestamp: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1587010770000,
      }),
      duration: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 14 }),
      endTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1588291200000 }),
      interest: t.String({ example: '0.19950000' }),
      interestRate: t.String({ example: '0.05201250' }),
      lot: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
      positionId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 51724 }),
      principal: t.String({ example: '100.00000000' }),
      projectId: t.String({ example: 'CUSDT14DAYSS001' }),
      projectName: t.String({ example: 'USDT' }),
      purchaseTime: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1587010771000,
      }),
      redeemDate: t.Date({ example: '2020-05-01' }),
      startTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1587081600000 }),
      status: t.String({ example: 'HOLDING' }),
      type: t.String({ example: 'CUSTOMIZED_FIXED' }),
    }),
  ),
  postSapiV1LendingPositionChangedQuery: t.Object({
    projectId: t.String(),
    lot: t.String(),
    positionId: t.Optional(t.String()),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1LendingPositionChangedResponse200: t.Object({
    dailyPurchaseId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 862290 }),
    success: t.Boolean(),
    time: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1577233578000 }),
  }),
  getSapiV1MiningPubAlgoListResponse200: t.Object({
    code: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 }),
    msg: t.String({ example: '' }),
    data: t.Array(
      t.Object({
        algoName: t.String({ example: 'sha256' }),
        algoId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
        poolIndex: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 }),
        unit: t.String({ example: 'h/s' }),
      }),
    ),
  }),
  getSapiV1MiningPubCoinListResponse200: t.Object({
    code: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 }),
    msg: t.String({ example: '' }),
    data: t.Array(
      t.Object({
        coinName: t.String({ example: 'BTC' }),
        coinId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
        poolIndex: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 }),
        algoId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
        algoName: t.String({ example: 'sha256' }),
      }),
    ),
  }),
  getSapiV1MiningWorkerDetailQuery: t.Object({
    algo: t.String(),
    userName: t.String(),
    workerName: t.String(),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MiningWorkerDetailResponse200: t.Object({
    code: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 }),
    msg: t.String({ example: '' }),
    data: t.Array(
      t.Object({
        workerName: t.String({ example: 'bhdc1.16A10404B', description: 'Mining Account name' }),
        type: t.String({ example: 'H_hashrate', description: 'Type of hourly hashrate' }),
        hashrateDatas: t.Array(
          t.Object({
            time: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1587902400000 }),
            hashrate: t.String({ example: '0' }),
            reject: t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 0,
              description: 'Rejection Rate',
            }),
          }),
        ),
      }),
    ),
  }),
  getSapiV1MiningWorkerListQuery: t.Object({
    algo: t.String(),
    userName: t.String(),
    pageIndex: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    sort: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sortColumn: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    workerStatus: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MiningWorkerListResponse200: t.Object({
    code: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 }),
    msg: t.String({ example: '' }),
    data: t.Object({
      workerDatas: t.Array(
        t.Object({
          workerId: t.String({ example: '1420554439452400131' }),
          workerName: t.String({ example: '2X73' }),
          status: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 3,
            description: 'Status：1 valid, 2 invalid, 3 no longer valid',
          }),
          hashRate: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 0,
            description: 'Real-time rate',
          }),
          dayHashRate: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 0,
            description: '24H Hashrate',
          }),
          rejectRate: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 0,
            description: 'Real-time Rejection Rate',
          }),
          lastShareTime: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1587712919000,
            description: 'Last submission time',
          }),
        }),
      ),
      totalNum: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 18530 }),
      pageSize: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 20 }),
    }),
  }),
  getSapiV1MiningPaymentListQuery: t.Object({
    algo: t.String(),
    userName: t.String(),
    coin: t.Optional(t.String({ example: 'BNB' })),
    startDate: t.Optional(t.String()),
    endDate: t.Optional(t.String()),
    pageIndex: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.String()),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MiningPaymentListResponse200: t.Object({
    code: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 }),
    msg: t.String({ example: '' }),
    data: t.Object({
      accountProfits: t.Array(
        t.Object({
          time: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1586188800000,
            description: 'Mining date',
          }),
          type: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 31,
            description:
              '0:Mining Wallet,5:Mining Address,7:Pool Savings,8:Transferred,31:Income Transfer ,32:Hashrate Resale-Mining Wallet 33:Hashrate Resale-Pool Savings',
          }),
          hashTransfer: t.Integer({
            format: 'nullable',
            maximum: 9007199254740991,
            example: null,
            description: 'Transferred Hashrate',
          }),
          transferAmount: t.Number({
            format: 'nullable',
            example: null,
            description: 'Transferred Income',
          }),
          dayHashRate: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 129129903378244,
            description: 'Daily Hashrate',
          }),
          profitAmount: t.Number({
            format: 'double',
            example: 8.6083060304,
            description: 'Earnings Amount',
          }),
          coinName: t.String({ example: 'BTC', description: 'Coin Type' }),
          status: t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            example: 2,
            description: 'Status：0:Unpaid, 1:Paying  2：Paid',
          }),
        }),
      ),
      totalNum: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 3,
        description: 'Total Rows',
      }),
      pageSize: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 20,
        description: 'Rows per page',
      }),
    }),
  }),
  getSapiV1MiningPaymentOtherQuery: t.Object({
    algo: t.String(),
    userName: t.String(),
    coin: t.Optional(t.String({ example: 'BNB' })),
    startDate: t.Optional(t.String()),
    endDate: t.Optional(t.String()),
    pageIndex: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.String()),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MiningPaymentOtherResponse200: t.Object({
    code: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 }),
    msg: t.String({ example: '' }),
    data: t.Object({
      otherProfits: t.Array(
        t.Object({
          time: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1607443200000,
            description: 'Mining date',
          }),
          coinName: t.String({ example: 'BTC', description: 'Coin Name' }),
          type: t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            example: 4,
            description:
              '1: Merged Mining, 2: Activity Bonus, 3:Rebate 4:Smart Pool 6:Income Transfer 7:Pool Savings',
          }),
          profitAmount: t.Number({ format: 'double', example: 0.0011859 }),
          status: t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            example: 2,
            description: '0:Unpaid, 1:Paying  2：Paid',
          }),
        }),
      ),
      totalNum: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 3,
        description: 'Total Rows',
      }),
      pageSize: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 20,
        description: 'Rows per page',
      }),
    }),
  }),
  getSapiV1MiningHashTransferConfigDetailsListQuery: t.Object({
    pageIndex: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.String()),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MiningHashTransferConfigDetailsListResponse200: t.Object({
    code: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 }),
    msg: t.String({ example: '' }),
    data: t.Object({
      configDetails: t.Array(
        t.Object({
          configId: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 168,
            description: 'Mining ID',
          }),
          poolUsername: t.String({ example: '123', description: 'Transfer out of subaccount' }),
          toPoolUsername: t.String({ example: 'user1', description: 'Transfer into subaccount' }),
          algoName: t.String({ example: 'Ethash', description: 'Transfer algorithm' }),
          hashRate: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 5000000,
            description: 'Transferred Hashrate quantity',
          }),
          startDay: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 20201210,
            description: 'Start date',
          }),
          endDay: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 20210405,
            description: 'End date',
          }),
          status: t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            example: 1,
            description: '0 Processing, 1：Cancelled, 2：Terminated ',
          }),
        }),
      ),
      totalNum: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 21 }),
      pageSize: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 200 }),
    }),
  }),
  getSapiV1MiningHashTransferProfitDetailsQuery: t.Object({
    configId: t.String(),
    userName: t.String(),
    pageIndex: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.String()),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MiningHashTransferProfitDetailsResponse200: t.Object({
    code: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 }),
    msg: t.String({ example: '' }),
    data: t.Object({
      profitTransferDetails: t.Array(
        t.Object({
          poolUsername: t.String({
            example: 'test4001',
            description: 'Transfer out of sub-account',
          }),
          toPoolUsername: t.String({ example: 'pop', description: 'Transfer into subaccount' }),
          algoName: t.String({ example: 'sha256', description: 'Transfer algorithm' }),
          hashRate: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 200000000000,
            description: 'Transferred Hashrate quantity',
          }),
          day: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 20201213,
            description: 'Transfer date',
          }),
          amount: t.Number({
            format: 'double',
            example: 0.2256872,
            description: 'Transfer income',
          }),
          coinName: t.String({ example: 'BTC' }),
        }),
      ),
      totalNum: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 8 }),
      pageSize: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 200 }),
    }),
  }),
  postSapiV1MiningHashTransferConfigQuery: t.Object({
    userName: t.String(),
    algo: t.String(),
    startDate: t.Optional(t.String()),
    endDate: t.Optional(t.String()),
    toPoolUser: t.String(),
    hashRate: t.String(),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1MiningHashTransferConfigResponse200: t.Object({
    code: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 }),
    msg: t.String({ example: '' }),
    data: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 171,
      description: 'Mining Account',
    }),
  }),
  postSapiV1MiningHashTransferConfigCancelQuery: t.Object({
    configId: t.String(),
    userName: t.String(),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1MiningHashTransferConfigCancelResponse200: t.Object({
    code: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 }),
    msg: t.String({ example: '' }),
    data: t.Boolean(),
  }),
  getSapiV1MiningStatisticsUserStatusQuery: t.Object({
    algo: t.String(),
    userName: t.String(),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MiningStatisticsUserStatusResponse200: t.Object({
    code: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 }),
    msg: t.String({ example: '' }),
    data: t.Object({
      fifteenMinHashRate: t.String({ example: '457835490067496409.00000000' }),
      dayHashRate: t.String({ example: '214289268068874127.65000000' }),
      validNum: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 }),
      invalidNum: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 17562 }),
      profitToday: t.Object({
        BTC: t.String({ example: '0.00314332' }),
        BSV: t.String({ example: '56.17055953' }),
        BCH: t.String({ example: '106.61586001' }),
      }),
      profitYesterday: t.Object({
        BTC: t.String({ example: '0.00314332' }),
        BSV: t.String({ example: '56.17055953' }),
        BCH: t.String({ example: '106.61586001' }),
      }),
      userName: t.String({ example: 'test' }),
      unit: t.String({ example: 'h/s' }),
      algo: t.String({ example: 'sha256' }),
    }),
  }),
  getSapiV1MiningStatisticsUserListQuery: t.Object({
    algo: t.String(),
    userName: t.String(),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MiningStatisticsUserListResponse200: t.Object({
    code: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 }),
    msg: t.String({ example: '' }),
    data: t.Array(
      t.Object({
        type: t.String({ example: 'H_hashrate' }),
        userName: t.String({ example: 'test' }),
        list: t.Array(
          t.Object({
            time: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1585267200000 }),
            hashrate: t.String({ example: '0.00000000' }),
            reject: t.String({ example: '0.00000000' }),
          }),
        ),
      }),
    ),
  }),
  getSapiV1MiningPaymentUidQuery: t.Object({
    algo: t.String(),
    startDate: t.Optional(t.String()),
    endDate: t.Optional(t.String()),
    pageIndex: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.String()),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1MiningPaymentUidResponse200: t.Object({
    code: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 0 }),
    msg: t.String({ example: '' }),
    data: t.Object({
      accountProfits: t.Array(
        t.Object({
          time: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1607443200000 }),
          coinName: t.String({ example: 'BTC' }),
          type: t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            example: 2,
            description: '0:Referral 1:Refund 2:Rebate',
          }),
          puid: t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            example: 59985472,
            description: 'puid',
          }),
          subName: t.String({ example: 'vdvaghani', description: 'Mining account' }),
          amount: t.Number({ example: 0.09186957 }),
        }),
      ),
      totalNum: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 3,
      }),
      pageSize: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 20,
      }),
    }),
  }),
  getSapiV1FuturesTransferQuery: t.Object({
    asset: t.String({ example: 'BTC' }),
    startTime: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1FuturesTransferResponse200: t.Object({
    rows: t.Array(
      t.Object({
        asset: t.String({ example: 'USDT' }),
        tranId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 100000001 }),
        amount: t.String({ example: '40.84624400' }),
        type: t.String({ example: '1' }),
        timestamp: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1555056425000,
        }),
        status: t.String({
          example: 'CONFIRMED',
          description:
            'one of PENDING (pending to execution), CONFIRMED (successfully transfered), FAILED (execution failed, nothing happened to your account);',
        }),
      }),
    ),
    total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
  }),
  postSapiV1FuturesTransferQuery: t.Object({
    asset: t.String({ example: 'BTC' }),
    amount: t.Number({ format: 'double', example: '1.01' }),
    type: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1FuturesTransferResponse200: t.Object({
    tranId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 100000001 }),
  }),
  getSapiV1FuturesHistDataLinkQuery: t.Object({
    symbol: t.String({ example: 'BTCUSDT' }),
    dataType: t.UnionEnum(['T_DEPTH', 'S_DEPTH'], { example: 'T_DEPTH', default: undefined }),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1FuturesHistDataLinkResponse200: t.Object({
    data: t.Array(
      t.Object({
        day: t.String({ example: '2023-06-30' }),
        url: t.String({
          example: 'https://bin-prod-user-rebate-bucket.s3.ap-northeast-1.amazonaws.com/xxx',
        }),
      }),
    ),
  }),
  postSapiV1AlgoFuturesNewOrderVpQuery: t.Object({
    symbol: t.String({ example: 'BNBUSDT' }),
    side: t.UnionEnum(['SELL', 'BUY'], { example: 'SELL', default: undefined }),
    positionSide: t.Optional(
      t.UnionEnum(['BOTH', 'LONG', 'SHORT'], { example: 'BOTH', default: undefined }),
    ),
    quantity: t.Number({ format: 'double' }),
    urgency: t.UnionEnum(['LOW', 'MEDIUM', 'HIGH'], { example: 'LOW', default: undefined }),
    clientAlgoId: t.Optional(t.String({ example: '00358ce6a268403398bd34eaa36dffe7' })),
    reduceOnly: t.Optional(t.Boolean()),
    limitPrice: t.Optional(t.Number({ format: 'double' })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1AlgoFuturesNewOrderVpResponse200: t.Object({
    clientAlgoId: t.String({ example: '00358ce6a268403398bd34eaa36dffe7' }),
    success: t.Boolean({ example: true }),
    code: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 }),
    msg: t.String({ example: 'OK' }),
  }),
  postSapiV1AlgoFuturesNewOrderTwapQuery: t.Object({
    symbol: t.String({ example: 'BNBUSDT' }),
    side: t.UnionEnum(['SELL', 'BUY'], { example: 'SELL', default: undefined }),
    positionSide: t.Optional(
      t.UnionEnum(['BOTH', 'LONG', 'SHORT'], { example: 'BOTH', default: undefined }),
    ),
    quantity: t.Number({ format: 'double' }),
    duration: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 300 }),
    clientAlgoId: t.Optional(t.String({ example: '00358ce6a268403398bd34eaa36dffe7' })),
    reduceOnly: t.Optional(t.Boolean()),
    limitPrice: t.Optional(t.Number({ format: 'double' })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1AlgoFuturesNewOrderTwapResponse200: t.Object({
    clientAlgoId: t.String({ example: '00358ce6a268403398bd34eaa36dffe7' }),
    success: t.Boolean({ example: true }),
    code: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 }),
    msg: t.String({ example: 'OK' }),
  }),
  deleteSapiV1AlgoFuturesOrderQuery: t.Object({
    algoId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  deleteSapiV1AlgoFuturesOrderResponse200: t.Object({
    algoId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 14511 }),
    success: t.Boolean({ example: true }),
    code: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 }),
    msg: t.String({ example: 'OK' }),
  }),
  getSapiV1AlgoFuturesOpenOrdersQuery: t.Object({
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1AlgoFuturesOpenOrdersResponse200: t.Object({
    total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    orders: t.Optional(
      t.Array(
        t.Object({
          algoId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 14517 }),
          symbol: t.String({ example: 'ETHUSDT' }),
          side: t.String({ example: 'SELL' }),
          positionSide: t.String({ example: 'SHORT' }),
          totalQty: t.String({ example: '5.00' }),
          executedQty: t.String({ example: '0.000' }),
          executedAmt: t.String({ example: '0.00000000' }),
          avgPrice: t.String({ example: '0.00' }),
          clientAlgoId: t.String({ example: 'd7096549481642f8a0bb69e9e2e31f2e' }),
          bookTime: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1649756817004,
          }),
          endTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 0 }),
          algoStatus: t.String({ example: 'WORKING' }),
          algoType: t.String({ example: 'VP' }),
          urgency: t.String({ example: 'LOW' }),
        }),
      ),
    ),
  }),
  getSapiV1AlgoFuturesHistoricalOrdersQuery: t.Object({
    symbol: t.Optional(t.String({ example: 'BNBUSDT' })),
    side: t.Optional(t.UnionEnum(['SELL', 'BUY'], { example: 'SELL', default: undefined })),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    pageSize: t.Optional(t.String()),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1AlgoFuturesHistoricalOrdersResponse200: t.Object({
    total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    orders: t.Array(
      t.Object({
        algoId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 14517 }),
        symbol: t.String({ example: 'ETHUSDT' }),
        side: t.String({ example: 'SELL' }),
        positionSide: t.String({ example: 'SHORT' }),
        totalQty: t.String({ example: '5.00' }),
        executedQty: t.String({ example: '0.000' }),
        executedAmt: t.String({ example: '0.00000000' }),
        avgPrice: t.String({ example: '0.00' }),
        clientAlgoId: t.String({ example: 'd7096549481642f8a0bb69e9e2e31f2e' }),
        bookTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1649756817004 }),
        endTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1649757088101 }),
        algoStatus: t.String({ example: 'WORKING' }),
        algoType: t.String({ example: 'VP' }),
        urgency: t.String({ example: 'LOW' }),
      }),
    ),
  }),
  getSapiV1AlgoFuturesSubOrdersQuery: t.Object({
    algoId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    pageSize: t.Optional(t.String()),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1AlgoFuturesSubOrdersResponse200: t.Object({
    total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    executedQty: t.String({ example: '1.000' }),
    executedAmt: t.String({ example: '3229.44000000' }),
    subOrders: t.Array(
      t.Object({
        algoId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 13723 }),
        orderId: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 8389765519993909000,
        }),
        orderStatus: t.String({ example: 'FILLED' }),
        executedQty: t.Optional(t.String({ example: '1.000' })),
        executedAmt: t.String({ example: '3229.44000000' }),
        feeAmt: t.String({ example: '-1.61471999' }),
        feeAsset: t.String({ example: 'USDT' }),
        bookTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1649756817004 }),
        avgPrice: t.String({ example: '3229.44' }),
        side: t.String({ example: 'SELL' }),
        symbol: t.String({ example: 'ETHUSDT' }),
        subId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
        timeInForce: t.String({ example: 'IMMEDIATE_OR_CANCEL' }),
        origQty: t.String({ example: '1.000' }),
      }),
    ),
  }),
  postSapiV1AlgoSpotNewOrderTwapQuery: t.Object({
    symbol: t.String({ example: 'BNBUSDT' }),
    side: t.UnionEnum(['SELL', 'BUY'], { example: 'SELL', default: undefined }),
    quantity: t.Number({ format: 'double', example: 1 }),
    duration: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 300,
    }),
    clientAlgoId: t.Optional(t.String()),
    limitPrice: t.Optional(t.Number({ format: 'float' })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1AlgoSpotNewOrderTwapResponse200: t.Object({
    clientAlgoId: t.String({ example: '65ce1630101a480b85915d7e11fd5078' }),
    success: t.Boolean({ example: true }),
    code: t.Integer({ maximum: 9007199254740991, example: 0 }),
    msg: t.String({ example: 'OK' }),
  }),
  deleteSapiV1AlgoSpotOrderQuery: t.Object({
    algoId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  deleteSapiV1AlgoSpotOrderResponse200: t.Object({
    algoId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 14511 }),
    success: t.Boolean({ example: true }),
    code: t.Integer({ maximum: 9007199254740991, example: 0 }),
    msg: t.String({ example: 'OK' }),
  }),
  getSapiV1AlgoSpotOpenOrdersQuery: t.Object({
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1AlgoSpotOpenOrdersResponse200: t.Object({
    total: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
    orders: t.Array(
      t.Object({
        algoId: t.Integer({ maximum: 9007199254740991, example: 14517 }),
        symbol: t.String({ example: 'ETHUSDT' }),
        side: t.String({ example: 'SELL' }),
        totalQty: t.String({ example: '5.000' }),
        executedQty: t.String({ example: '0.000' }),
        executedAmt: t.String({ example: '0.000' }),
        avgPrice: t.String({ example: '0.00' }),
        clientAlgoId: t.String({ example: 'd7096549481642f8a0bb69e9e2e31f2e' }),
        bookTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1649756817004 }),
        endTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1649756817004 }),
        algoStatus: t.String({ example: 'WORKING' }),
        algoType: t.String({ example: 'TWAP' }),
        urgency: t.String({ example: 'LOW' }),
      }),
    ),
  }),
  getSapiV1AlgoSpotHistoricalOrdersQuery: t.Object({
    symbol: t.String({ example: 'BNBUSDT' }),
    side: t.UnionEnum(['SELL', 'BUY'], { example: 'SELL', default: undefined }),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    pageSize: t.Optional(t.String()),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1AlgoSpotHistoricalOrdersResponse200: t.Object({
    total: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
    orders: t.Array(
      t.Object({
        algoId: t.Integer({ maximum: 9007199254740991, example: 14517 }),
        symbol: t.String({ example: 'ETHUSDT' }),
        side: t.String({ example: 'SELL' }),
        totalQty: t.String({ example: '5.000' }),
        executedQty: t.String({ example: '0.000' }),
        executedAmt: t.String({ example: '0.000' }),
        avgPrice: t.String({ example: '0.00' }),
        clientAlgoId: t.String({ example: 'd7096549481642f8a0bb69e9e2e31f2e' }),
        bookTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1649756817004 }),
        endTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1649756817004 }),
        algoStatus: t.String({ example: 'WORKING' }),
        algoType: t.String({ example: 'VP' }),
        urgency: t.String({ example: 'LOW' }),
      }),
    ),
  }),
  getSapiV1AlgoSpotSubOrdersQuery: t.Object({
    algoId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    pageSize: t.Optional(t.String()),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1AlgoSpotSubOrdersResponse200: t.Object({
    total: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
    executedQty: t.String({ example: '1.000' }),
    executedAmt: t.String({ example: '3229.44000000' }),
    subOrders: t.Array(
      t.Object({
        algoId: t.Integer({ maximum: 9007199254740991, example: 14517 }),
        orderId: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 8389765519993909000,
        }),
        orderStatus: t.String({ example: 'FILLED' }),
        executedQty: t.String({ example: '0.000' }),
        executedAmt: t.String({ example: '0.000' }),
        feeAmt: t.String({ example: '-1.61471999' }),
        feeAsset: t.String({ example: 'USDT' }),
        bookTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1649319001964 }),
        avgPrice: t.String({ example: '3229.44' }),
        side: t.String({ example: 'SELL' }),
        symbol: t.String({ example: 'ETHUSDT' }),
        subId: t.Integer({ maximum: 9007199254740991, example: 1 }),
        timeInForce: t.String({ example: 'IMMEDIATE_OR_CANCEL' }),
        origQty: t.String({ example: '1.000' }),
      }),
    ),
  }),
  getSapiV1PortfolioAccountQuery: t.Object({
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1PortfolioAccountResponse200: t.Object({
    uniMMR: t.String({
      example: '1.87987800',
      description: 'Classic Portfolio margin account maintenance margin rate',
    }),
    accountEquity: t.String({
      example: '122607.35137903',
      description: 'Account equity, unit is USD',
    }),
    actualEquity: t.String({
      example: '142607.35137903',
      description: 'Actual equity, unit is USD',
    }),
    accountMaintMargin: t.String({
      example: '23.72469206',
      description: 'Classic Portfolio margin account maintenance margin, unit is USD',
    }),
    accountStatus: t.String({
      example: 'NORMAL',
      description:
        'Classic Portfolio margin account status:"NORMAL", "MARGIN_CALL", "SUPPLY_MARGIN", "REDUCE_ONLY", "ACTIVE_LIQUIDATION", "FORCE_LIQUIDATION", "BANKRUPTED"',
    }),
    accountType: t.String({ example: 'PM_1', description: 'PM_1 for classic PM, PM_2 for PM' }),
  }),
  getSapiV1PortfolioCollateralRateResponse200: t.Array(
    t.Object({
      asset: t.String({ example: 'USDC' }),
      collateralRate: t.String({ example: '1.0000' }),
    }),
  ),
  getSapiV2PortfolioCollateralRateQuery: t.Object({
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV2PortfolioCollateralRateResponse200: t.Array(
    t.Object({
      asset: t.String({ example: 'BNB' }),
      collateralInfo: t.Array(
        t.Object({
          tierFloor: t.String({ example: '0.0000' }),
          tierCap: t.String({ example: '1000.0000' }),
          collateralRate: t.String({ example: '1.0000' }),
        }),
      ),
    }),
  ),
  getSapiV1PortfolioPmLoanQuery: t.Object({
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1PortfolioPmLoanResponse200: t.Object({
    asset: t.String({ example: 'BUSD' }),
    amount: t.String({ example: '579.45' }),
  }),
  postSapiV1PortfolioRepayQuery: t.Object({
    from: t.Optional(t.String({ example: 'SPOT' })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1PortfolioRepayResponse200: t.Object({
    tranId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 58203331886213500 }),
  }),
  getSapiV1PortfolioInterestHistoryQuery: t.Object({
    asset: t.String({ example: 'BTC' }),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1PortfolioInterestHistoryResponse200: t.Array(
    t.Object({
      asset: t.String({ example: 'USDT' }),
      interest: t.String({ example: '24.4440' }),
      interestAccruedTime: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1672801339253,
      }),
      interestRate: t.String({ example: '0.0001164' }),
      principal: t.String({ example: '210000' }),
    }),
  ),
  getSapiV1PortfolioAssetIndexPriceQuery: t.Object({
    asset: t.Optional(t.String({ example: 'BTC' })),
  }),
  getSapiV1PortfolioAssetIndexPriceResponse200: t.Array(
    t.Object({
      asset: t.String({ example: 'USDT' }),
      assetIndexPrice: t.String({ example: '28251.9136906' }),
      time: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1683518338121 }),
    }),
  ),
  postSapiV1PortfolioAutoCollectionQuery: t.Object({
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1PortfolioAutoCollectionResponse200: t.Object({ msg: t.String({ example: 'success' }) }),
  postSapiV1PortfolioBnbTransferQuery: t.Object({
    transferSide: t.UnionEnum(['TO_UM', 'FROM_UM'], { example: 'TO_UM', default: undefined }),
    amount: t.Number({ format: 'double', example: '1.01' }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1PortfolioBnbTransferResponse200: t.Object({
    tranId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 100000001 }),
  }),
  getSapiV1PortfolioRepayFuturesSwitchQuery: t.Object({
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1PortfolioRepayFuturesSwitchResponse200: t.Object({
    autoRepay: t.Boolean({ example: true }),
  }),
  postSapiV1PortfolioRepayFuturesSwitchQuery: t.Object({
    autoRepay: t.Boolean({ example: true }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1PortfolioRepayFuturesSwitchResponse200: t.Object({
    msg: t.String({ example: 'success' }),
  }),
  postSapiV1PortfolioRepayFuturesNegativeBalanceQuery: t.Object({
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1PortfolioRepayFuturesNegativeBalanceResponse200: t.Object({
    msg: t.String({ example: 'success' }),
  }),
  getSapiV1PortfolioMarginAssetLeverageResponse200: t.Array(
    t.Object({
      asset: t.Optional(t.String({ example: 'USDC' })),
      collateralRate: t.Optional(t.String({ example: '1.0000' })),
    }),
  ),
  postSapiV1PortfolioAssetCollectionQuery: t.Object({
    asset: t.String({ example: 'BTC' }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1PortfolioAssetCollectionResponse200: t.Object({
    msg: t.String({ example: 'success' }),
  }),
  getSapiV1BlvtTokenInfoQuery: t.Object({ tokenName: t.Optional(t.String()) }),
  getSapiV1BlvtTokenInfoResponse200: t.Array(
    t.Object({
      tokenName: t.String({ example: 'BTCDOWN' }),
      description: t.String({ example: '3X Short Bitcoin Token' }),
      underlying: t.String({ example: 'BTC' }),
      tokenIssued: t.String({ example: '717953.95' }),
      basket: t.String({ example: '-821.474 BTCUSDT Futures' }),
      currentBaskets: t.Array(
        t.Object({
          symbol: t.String({ example: 'BTCUSDT' }),
          amount: t.String({ example: '-1183.984' }),
          notionalValue: t.String({ example: '-22871089.96704' }),
        }),
      ),
      nav: t.String({ example: '4.79' }),
      realLeverage: t.String({ example: '-2.316' }),
      fundingRate: t.String({ example: '0.001020' }),
      dailyManagementFee: t.String({ example: '0.0001' }),
      purchaseFeePct: t.String({ example: '0.0010' }),
      dailyPurchaseLimit: t.String({ example: '100000.00' }),
      redeemFeePct: t.String({ example: '0.0010' }),
      dailyRedeemLimit: t.String({ example: '1000000.00' }),
      timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1583127900000 }),
    }),
  ),
  postSapiV1BlvtSubscribeQuery: t.Object({
    tokenName: t.String(),
    cost: t.Number({ format: 'double' }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1BlvtSubscribeResponse200: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 123 }),
    status: t.String({
      example: 'S',
      description: 'S, P, and F for "success", "pending", and "failure"',
    }),
    tokenName: t.String({ example: 'LINKUP' }),
    amount: t.String({ example: '0.9559090500', description: 'subscribed token amount' }),
    cost: t.String({ example: '9.99999995', description: 'subscription cost in usdt' }),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1600249972899 }),
  }),
  getSapiV1BlvtSubscribeRecordQuery: t.Object({
    tokenName: t.Optional(t.String()),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 5 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1BlvtSubscribeRecordResponse200: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
    tokenName: t.String({ example: 'LINKUP' }),
    amount: t.String({ example: '0.54216292', description: 'Subscription amount' }),
    nav: t.String({ example: '18.42621386', description: 'NAV price of subscription' }),
    fee: t.String({ example: '0.00999000', description: 'Subscription fee in usdt' }),
    totalCharge: t.String({ example: '9.99999991', description: 'Subscription cost in usdt' }),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1599127217916 }),
  }),
  postSapiV1BlvtRedeemQuery: t.Object({
    tokenName: t.String(),
    amount: t.Number({ format: 'double', example: '1.01' }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1BlvtRedeemResponse200: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 123 }),
    status: t.String({
      example: 'S',
      description: 'S, P, and F for "success", "pending", and "failure"',
    }),
    tokenName: t.String({ example: 'LINKUP' }),
    redeemAmount: t.String({ example: '0.95590905', description: 'Redemption token amount' }),
    amount: t.String({ example: '10.05022099', description: 'Redemption value in usdt' }),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1600250279614 }),
  }),
  getSapiV1BlvtRedeemRecordQuery: t.Object({
    tokenName: t.Optional(t.String()),
    id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1BlvtRedeemRecordResponse200: t.Array(
    t.Object({
      id: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
      tokenName: t.String({ example: 'LINKUP' }),
      amount: t.String({ example: '0.54216292', description: 'Redemption amount' }),
      nav: t.String({ example: '18.36345064', description: 'NAV of redemption' }),
      fee: t.String({ example: '0.00995598', description: 'Reemption fee' }),
      netProceed: t.String({ example: '9.94602604', description: 'Net redemption value in usdt' }),
      timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1599128003050 }),
    }),
  ),
  getSapiV1BlvtUserLimitQuery: t.Object({
    tokenName: t.Optional(t.String()),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1BlvtUserLimitResponse200: t.Array(
    t.Object({
      tokenName: t.String({ example: 'LINKUP' }),
      userDailyTotalPurchaseLimit: t.String({ example: '1000', description: 'USDT' }),
      userDailyTotalRedeemLimit: t.String({ example: '1000', description: 'USDT' }),
    }),
  ),
  getSapiV1C2cOrderMatchListUserOrderHistoryQuery: t.Object({
    tradeType: t.UnionEnum(['BUY', 'SELL'], { default: undefined }),
    startTimestamp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTimestamp: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    rows: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1C2cOrderMatchListUserOrderHistoryResponse200: t.Object({
    code: t.String({ example: '000000' }),
    message: t.String({ example: 'success' }),
    data: t.Array(
      t.Object({
        orderNumber: t.String({ example: '20219644646554779648' }),
        advNo: t.String({ example: '11218246497340923904' }),
        tradeType: t.String({ example: 'SELL' }),
        asset: t.String({ example: 'BUSD' }),
        fiat: t.String({ example: 'CNY' }),
        fiatSymbol: t.String({ example: '￥' }),
        amount: t.String({ example: '5000.00000000', description: 'Quantity (in Crypto)' }),
        totalPrice: t.String({ example: '33400.00000000' }),
        unitPrice: t.String({ example: '6.68', description: 'Unit Price (in Fiat)' }),
        orderStatus: t.String({
          example: 'COMPLETED',
          description:
            'PENDING, TRADING, BUYER_PAYED, DISTRIBUTING, COMPLETED, IN_APPEAL, CANCELLED, CANCELLED_BY_SYSTEM',
        }),
        createTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1619361369000,
        }),
        commission: t.String({ example: '0', description: 'Transaction Fee (in Crypto)' }),
        counterPartNickName: t.String({ example: 'ab***' }),
        advertisementRole: t.String({ example: 'TAKER' }),
      }),
    ),
    total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    success: t.Boolean(),
  }),
  getSapiV1LoanVipOngoingOrdersQuery: t.Object({
    orderId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    collateralAccountId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    loanCoin: t.Optional(t.String({ example: 'BUSD' })),
    collateralCoin: t.Optional(t.String({ example: 'BNB' })),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 10 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1LoanVipOngoingOrdersResponse200: t.Object({
    rows: t.Array(
      t.Object({
        orderId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 100000001 }),
        loanCoin: t.String({ example: 'BUSD' }),
        totalDebt: t.String({ example: '10000' }),
        residualInterest: t.String({ example: '10.27687923' }),
        collateralAccountId: t.String({ example: '12345678, 23456789' }),
        collateralCoin: t.String({ example: 'BNB,BTC,ETH' }),
        collateralValue: t.String({
          example: '25000.27565492',
          description: 'locked collateral value shown in USD value',
        }),
        totalCollateralValueAfterHaircut: t.Optional(t.String({ example: '25000.27565492' })),
        lockedCollateralValue: t.Optional(t.String({ example: '25000.27565492' })),
        currentLTV: t.String({ example: '0.57' }),
        expirationTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1575018510000,
        }),
        loanDate: t.String({ example: '1676851200000' }),
        loanRate: t.String({ example: '0.0123' }),
        loanTerm: t.String({ example: '30days' }),
      }),
    ),
    total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
  }),
  postSapiV1LoanVipRepayQuery: t.Object({
    orderId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    amount: t.Number({ format: 'double', example: '1.01' }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1LoanVipRepayResponse200: t.Object({
    loanCoin: t.String({ example: 'BUSD' }),
    repayAmount: t.String({ example: '200.5' }),
    remainingPrincipal: t.String({ example: '100.5' }),
    remainingInterest: t.String({ example: '0' }),
    collateralCoin: t.String({ example: 'BNB,BTC,ETH' }),
    currentLTV: t.String({ example: '0.25' }),
    repayStatus: t.String({ example: 'Repaid', description: 'Repaid, Repaying, Failed' }),
  }),
  getSapiV1LoanVipRepayHistoryQuery: t.Object({
    orderId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    loanCoin: t.Optional(t.String({ example: 'BUSD' })),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 10 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1LoanVipRepayHistoryResponse200: t.Object({
    rows: t.Array(
      t.Object({
        loanCoin: t.String({ example: 'BUSD' }),
        repayAmount: t.String({ example: '10000' }),
        collateralCoin: t.String({ example: 'BNB,BTC,ETH' }),
        repayStatus: t.String({ example: 'Repaid', description: 'Repaid, Repaying, Failed' }),
        repayTime: t.String({ example: '1575018510000' }),
        orderId: t.String({ example: '756783308056935434' }),
      }),
    ),
    total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
  }),
  getSapiV1LoanVipCollateralAccountQuery: t.Object({
    orderId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    collateralAccountId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1LoanVipCollateralAccountResponse200: t.Object({
    rows: t.Array(
      t.Object({
        collateralAccountId: t.String({ example: '12345678' }),
        collateralCoin: t.String({ example: 'BNB,BTC,ETH' }),
        collateralValue: t.String({
          example: '500.27565492',
          description: 'locked collateral value shown in USD value',
        }),
      }),
    ),
    total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
  }),
  postSapiV1LoanVipBorrowQuery: t.Object({
    loanAccountId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    loanCoin: t.Optional(t.String({ example: 'BUSD' })),
    loanAmount: t.Number({ format: 'float' }),
    collateralAccountId: t.String(),
    collateralCoin: t.String(),
    isFlexibleRate: t.UnionEnum(['TRUE', 'FALSE'], { example: 'TRUE', default: undefined }),
    loanTerm: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1LoanVipBorrowResponse200: t.Object({
    loanAccountId: t.String({ example: '12345678' }),
    requestId: t.String({ example: '12345678' }),
    loanCoin: t.String({ example: 'BTC' }),
    isFlexibleRate: t.String({ example: 'No' }),
    loanAmount: t.String({ example: '100.55' }),
    collateralAccountId: t.String({ example: '12345678,12345678,12345678' }),
    collateralCoin: t.String({ example: 'BUSD,USDT,ETH' }),
    loanTerm: t.Optional(t.String({ example: '30' })),
  }),
  getSapiV1LoanVipLoanableDataQuery: t.Object({
    loanCoin: t.Optional(t.String({ example: 'BUSD' })),
    vipLevel: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1LoanVipLoanableDataResponse200: t.Object({
    total: t.Integer({ maximum: 9007199254740991, example: 1 }),
    rows: t.Array(
      t.Object({
        loanCoin: t.String({ example: 'BUSD' }),
        _flexibleDailyInterestRate: t.String({ example: '0.001503' }),
        _flexibleYearlyInterestRate: t.String({ example: '0.548595' }),
        _30dDailyInterestRate: t.String({ example: '0.000136' }),
        _30dYearlyInterestRate: t.String({ example: '0.03450' }),
        _60dDailyInterestRate: t.String({ example: '0.000145' }),
        _60dYearlyInterestRate: t.String({ example: '0.04103' }),
        minLimit: t.String({ example: '100' }),
        maxLimit: t.String({ example: '1000000' }),
        vipLevel: t.Integer({ maximum: 9007199254740991, example: 1 }),
      }),
    ),
  }),
  getSapiV1LoanVipCollateralDataQuery: t.Object({
    collateralCoin: t.Optional(t.String({ example: 'BNB' })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1LoanVipCollateralDataResponse200: t.Object({
    rows: t.Array(
      t.Object({
        collateralCoin: t.String({ example: 'BUSD' }),
        _1stCollateralRatio: t.String({ example: '100%' }),
        _1stCollateralRange: t.String({ example: '1-10000000' }),
        _2ndCollateralRatio: t.String({ example: '80%' }),
        _2ndCollateralRange: t.String({ example: '10000000-100000000' }),
        _3rdCollateralRatio: t.String({ example: '60%' }),
        _3rdCollateralRange: t.String({ example: '100000000-1000000000' }),
        _4thCollateralRatio: t.String({ example: '0%' }),
        _4thCollateralRange: t.String({ example: '>10000000000' }),
      }),
    ),
    total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
  }),
  getSapiV1LoanVipRequestDataQuery: t.Object({
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 5 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1LoanVipRequestDataResponse200: t.Object({
    total: t.Integer({ maximum: 9007199254740991, example: 1 }),
    rows: t.Array(
      t.Object({
        loanAccountId: t.String({ example: '12345678' }),
        orderId: t.String({ example: '12345678' }),
        requestId: t.String({ example: '12345678' }),
        loanCoin: t.String({ example: 'BTC' }),
        loanAmount: t.String({ example: '100.5' }),
        collateralAccountId: t.String({ example: '12345678,12345678,12345678' }),
        collateralCoin: t.String({ example: 'BUSD,USDT,ETH' }),
        loanTerm: t.Integer({ maximum: 9007199254740991, example: '30' }),
        status: t.Integer({ maximum: 9007199254740991, example: 'Repaid' }),
      }),
    ),
  }),
  getSapiV1LoanVipRequestInterestRateQuery: t.Object({
    loanCoin: t.Optional(t.String({ example: 'BUSD' })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1LoanVipRequestInterestRateResponse200: t.Array(
    t.Object({
      asset: t.String({ example: 'BUSD' }),
      flexibleDailyInterestRate: t.String({ example: '0.001503' }),
      flexibleYearlyInterestRate: t.String({ example: '0.548595' }),
      time: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1577233578000 }),
    }),
  ),
  postSapiV1LoanVipRenewQuery: t.Object({
    orderId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    loanTerm: t.Optional(t.Integer({ maximum: 9007199254740991, example: 30 })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1LoanVipRenewResponse200: t.Object({
    loanAccountId: t.String({ example: '12345678' }),
    loanCoin: t.String({ example: 'BTC' }),
    loanAmount: t.String({ example: '100.55' }),
    collateralAccountId: t.String({ example: '12345677,12345678,12345679' }),
    collateralCoin: t.String({ example: 'BUSD,USDT,ETH' }),
    loanTerm: t.String({ example: '30' }),
  }),
  getSapiV1LoanIncomeQuery: t.Object({
    asset: t.Optional(t.String({ example: 'BNB' })),
    type: t.Optional(
      t.UnionEnum(
        [
          'borrowIn',
          'collateralSpent',
          'repayAmount',
          'collateralReturn',
          'addCollateral',
          'removeCollateral',
          'collateralReturnAfterLiquidation',
        ],
        { default: undefined },
      ),
    ),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 20 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1LoanIncomeResponse200: t.Array(
    t.Object({
      asset: t.String({ example: 'BUSD' }),
      type: t.String({ example: 'borrowIn' }),
      amount: t.String({ example: '100' }),
      timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1633771139847 }),
      tranId: t.String({ example: '80423589583' }),
    }),
  ),
  postSapiV1LoanBorrowQuery: t.Object({
    loanCoin: t.String({ example: 'BUSD' }),
    loanAmount: t.Optional(t.Number({ format: 'float', example: 100.1 })),
    collateralCoin: t.String({ example: 'BNB' }),
    collateralAmount: t.Optional(t.Number({ format: 'float', example: 50.5 })),
    loanTerm: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 30,
    }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1LoanBorrowResponse200: t.Object({
    loanCoin: t.String({ example: 'BUSD' }),
    loanAmount: t.String({ example: '100.5' }),
    collateralCoin: t.String({ example: 'BNB' }),
    collateralAmount: t.String({ example: '50.5' }),
    hourlyInterestRate: t.String({ example: '0.001234' }),
    orderId: t.String({ example: '100000001' }),
  }),
  getSapiV1LoanBorrowHistoryQuery: t.Object({
    orderId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 10 })),
    loanCoin: t.Optional(t.String({ example: 'BUSD' })),
    collateralCoin: t.Optional(t.String({ example: 'BNB' })),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 10 })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1LoanBorrowHistoryResponse200: t.Object({
    rows: t.Array(
      t.Object({
        orderId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 100000001 }),
        loanCoin: t.String({ example: 'BUSD' }),
        initialLoanAmount: t.String({ example: '10000' }),
        hourlyInterestRate: t.String({ example: '0.000057' }),
        loanTerm: t.String({ example: '7' }),
        collateralCoin: t.String({ example: 'BNB' }),
        initialCollateralAmount: t.String({ example: '49.27565492' }),
        borrowTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1575018510000,
        }),
        status: t.String({
          example:
            'Accruing_Interest, Overdue, Liquidating, Repaying, Repaid, Liquidated, Pending, Failed',
        }),
      }),
    ),
    total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
  }),
  getSapiV1LoanOngoingOrdersQuery: t.Object({
    orderId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 10 })),
    loanCoin: t.Optional(t.String({ example: 'BUSD' })),
    collateralCoin: t.Optional(t.String({ example: 'BNB' })),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 10 })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1LoanOngoingOrdersResponse200: t.Object({
    rows: t.Array(
      t.Object({
        orderId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 100000001 }),
        loanCoin: t.String({ example: 'BUSD' }),
        totalDebt: t.String({ example: '10000' }),
        residualInterest: t.String({ example: '10.27687923' }),
        collateralCoin: t.String({ example: 'BNB' }),
        collateralAmount: t.String({ example: '49.27565492' }),
        currentLTV: t.String({ example: '0.57' }),
        expirationTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1575018510000,
        }),
      }),
    ),
    total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
  }),
  postSapiV1LoanRepayQuery: t.Object({
    orderId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 123456789 }),
    amount: t.Number({ format: 'double', example: 100.5 }),
    type: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    collateralReturn: t.Optional(t.Boolean({ example: true })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1LoanRepayResponse200: t.Union([RepaymentInfoSchema, RepaymentInfo2Schema]),
  getSapiV1LoanRepayHistoryQuery: t.Object({
    orderId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 10 })),
    loanCoin: t.Optional(t.String({ example: 'BUSD' })),
    collateralCoin: t.Optional(t.String({ example: 'BNB' })),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 10 })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1LoanRepayHistoryResponse200: t.Object({
    rows: t.Array(
      t.Object({
        loanCoin: t.String({ example: 'BUSD' }),
        repayAmount: t.String({ example: '10000' }),
        collateralCoin: t.String({ example: 'BNB' }),
        collateralUsed: t.String({ example: '0' }),
        collateralReturn: t.String({ example: '49.27565492' }),
        repayType: t.String({ example: '1' }),
        repayStatus: t.String({
          example: 'Repaid',
          description:
            "'repayType': '1' // 1 for 'repay with borrowed coin', 2 for 'repay with collateral' 'repayStatus': 'Repaid' // Repaid, Repaying, Failed",
        }),
        repayTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1575018510000,
        }),
        orderId: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 756783308056935400,
        }),
      }),
    ),
    total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
  }),
  postSapiV1LoanAdjustLtvQuery: t.Object({
    orderId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 123456789 }),
    amount: t.Number({ format: 'double', example: 100.5 }),
    direction: t.UnionEnum(['ADDITIONAL', 'REDUCED'], {
      example: 'ADDITIONAL',
      default: undefined,
    }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1LoanAdjustLtvResponse200: t.Object({
    loanCoin: t.String({ example: 'BUSD' }),
    collateralCoin: t.String({ example: 'BNB' }),
    direction: t.String({ example: 'ADDITIONAL' }),
    amount: t.String({ example: '5.235' }),
    currentLTV: t.String({ example: '0.52' }),
  }),
  getSapiV1LoanLtvAdjustmentHistoryQuery: t.Object({
    orderId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 10 })),
    loanCoin: t.Optional(t.String({ example: 'BUSD' })),
    collateralCoin: t.Optional(t.String({ example: 'BNB' })),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 10 })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1LoanLtvAdjustmentHistoryResponse200: t.Object({
    rows: t.Array(
      t.Object({
        loanCoin: t.String({ example: 'BUSD' }),
        collateralCoin: t.String({ example: 'BNB' }),
        direction: t.String({ example: 'ADDITIONAL' }),
        amount: t.String({ example: '5.235' }),
        preLTV: t.String({ example: '0.78' }),
        afterLTV: t.String({ example: '0.56' }),
        adjustTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1575018510000,
        }),
        orderId: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 756783308056935400,
        }),
      }),
    ),
    total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
  }),
  getSapiV1LoanLoanableDataQuery: t.Object({
    loanCoin: t.Optional(t.String({ example: 'BUSD' })),
    vipLevel: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1LoanLoanableDataResponse200: t.Object({
    rows: t.Array(
      t.Object({
        loanCoin: t.String({ example: 'BUSD' }),
        _7dHourlyInterestRate: t.String({ example: '0.00000491' }),
        _7dDailyInterestRate: t.String({ example: '0.000118' }),
        _14dHourlyInterestRate: t.String({ example: '0.00000491' }),
        _14dDailyInterestRate: t.String({ example: '0.000118' }),
        _30dHourlyInterestRate: t.String({ example: '0.00000567' }),
        _30dDailyInterestRate: t.String({ example: '0.000136' }),
        _90dHourlyInterestRate: t.String({ example: '0.00000596' }),
        _90dDailyInterestRate: t.String({ example: '0.000143' }),
        _180dHourlyInterestRate: t.String({ example: '0.00000631' }),
        _180dDailyInterestRate: t.String({ example: '0.000151' }),
        minLimit: t.String({ example: '100' }),
        maxLimit: t.String({ example: '1000000' }),
        vipLevel: t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: 1,
        }),
      }),
    ),
    total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
  }),
  getSapiV1LoanCollateralDataQuery: t.Object({
    collateralCoin: t.Optional(t.String({ example: 'BNB' })),
    vipLevel: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1LoanCollateralDataResponse200: t.Object({
    rows: t.Array(
      t.Object({
        collateralCoin: t.String({ example: 'BNB' }),
        initialLTV: t.String({ example: '0.65' }),
        marginCallLTV: t.String({ example: '0.75' }),
        liquidationLTV: t.String({ example: '0.83' }),
        maxLimit: t.String({ example: '1000000' }),
        vipLevel: t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: 1,
        }),
      }),
    ),
    total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
  }),
  getSapiV1LoanRepayCollateralRateQuery: t.Object({
    loanCoin: t.String({ example: 'BUSD' }),
    collateralCoin: t.String({ example: 'BNB' }),
    repayAmount: t.Number({ format: 'float' }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1LoanRepayCollateralRateResponse200: t.Object({
    loanCoin: t.String({ example: 'BUSD' }),
    collateralCoin: t.String({ example: 'BUSD' }),
    repayAmount: t.String({ example: '1000' }),
    rate: t.String({ example: '300.36781234', description: 'rate of collateral coin/loan coin' }),
  }),
  postSapiV1LoanCustomizeMargin_callQuery: t.Object({
    orderId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    collateralCoin: t.Optional(t.String({ example: 'BNB' })),
    marginCall: t.Number({ format: 'float' }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1LoanCustomizeMargin_callResponse200: t.Object({
    rows: t.Array(
      t.Object({
        orderId: t.String({ example: '100000001' }),
        collateralCoin: t.String({ example: 'BNB' }),
        preMarginCall: t.String({ example: '0.8' }),
        afterMarginCall: t.String({ example: '0.7' }),
        customizeTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1575018510000,
        }),
      }),
    ),
    total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
  }),
  postSapiV2LoanFlexibleBorrowQuery: t.Object({
    loanCoin: t.Optional(t.String({ example: 'BUSD' })),
    loanAmount: t.Optional(t.Number({ format: 'float', example: 100.1 })),
    collateralCoin: t.Optional(t.String({ example: 'BNB' })),
    collateralAmount: t.Optional(t.Number({ format: 'float', example: 50.5 })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV2LoanFlexibleBorrowResponse200: t.Object({
    loanCoin: t.String({ example: 'BUSD' }),
    loanAmount: t.String({ example: '100.5' }),
    collateralCoin: t.Optional(t.String({ example: 'BNB' })),
    collateralAmount: t.String({ example: '50.5' }),
    status: t.String({ example: 'Succeeds' }),
  }),
  getSapiV2LoanFlexibleOngoingOrdersQuery: t.Object({
    loanCoin: t.Optional(t.String({ example: 'BUSD' })),
    collateralCoin: t.Optional(t.String({ example: 'BNB' })),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 5 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV2LoanFlexibleOngoingOrdersResponse200: t.Object({
    total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    rows: t.Array(
      t.Object({
        loanCoin: t.String({ example: 'BUSD' }),
        totalDebt: t.String({ example: '10000' }),
        collateralCoin: t.String({ example: 'BNB' }),
        collateralAmount: t.String({ example: '49.27565492' }),
        currentLTV: t.String({ example: '0.57' }),
      }),
    ),
  }),
  getSapiV2LoanFlexibleBorrowHistoryQuery: t.Object({
    loanCoin: t.Optional(t.String({ example: 'BUSD' })),
    collateralCoin: t.Optional(t.String({ example: 'BNB' })),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 5 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV2LoanFlexibleBorrowHistoryResponse200: t.Object({
    total: t.Integer({ maximum: 9007199254740991, example: 1 }),
    rows: t.Array(
      t.Object({
        loanCoin: t.String({ example: 'BUSD' }),
        initialLoanAmount: t.String({ example: '10000' }),
        collateralCoin: t.String({ example: 'BNB' }),
        initialCollateralAmount: t.String({ example: '49.27565492' }),
        borrowTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1575018510000,
        }),
        status: t.String({ example: 'Succeeds' }),
      }),
    ),
  }),
  postSapiV2LoanFlexibleRepayQuery: t.Object({
    loanCoin: t.Optional(t.String({ example: 'BUSD' })),
    collateralCoin: t.Optional(t.String({ example: 'BNB' })),
    repayAmount: t.Number({ format: 'float' }),
    collateralReturn: t.Optional(t.Boolean({ example: true })),
    fullRepayment: t.Optional(t.Boolean({ example: true })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV2LoanFlexibleRepayResponse200: t.Object({
    loanCoin: t.String({ example: 'BUSD' }),
    collateralCoin: t.String({ example: 'BNB' }),
    remainingDebt: t.String({ example: '50.5' }),
    remainingCollateral: t.String({ example: '50.5' }),
    fullRepayment: t.Boolean({ example: false }),
    currentLTV: t.String({ example: '50.5' }),
    repayStatus: t.String({ example: 'Repaid', description: 'Repaid, Repaying, Failed' }),
  }),
  getSapiV2LoanFlexibleRepayHistoryQuery: t.Object({
    loanCoin: t.Optional(t.String({ example: 'BUSD' })),
    collateralCoin: t.Optional(t.String({ example: 'BNB' })),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 5 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV2LoanFlexibleRepayHistoryResponse200: t.Object({
    rows: t.Array(
      t.Object({
        loanCoin: t.String({ example: 'BUSD' }),
        repayAmount: t.String({ example: '10000' }),
        collateralCoin: t.String({ example: 'BNB' }),
        collateralReturn: t.String({ example: '100' }),
        repayStatus: t.String({ example: 'Repaid' }),
        repayTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1575018510000,
        }),
      }),
    ),
    total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
  }),
  postSapiV2LoanFlexibleAdjustLtvQuery: t.Object({
    loanCoin: t.Optional(t.String({ example: 'BUSD' })),
    collateralCoin: t.Optional(t.String({ example: 'BNB' })),
    adjustmentAmount: t.Number({ format: 'float' }),
    direction: t.UnionEnum(['ADDITIONAL', 'REDUCED'], { default: undefined }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV2LoanFlexibleAdjustLtvResponse200: t.Object({
    loanCoin: t.String({ example: 'BUSD' }),
    collateralCoin: t.String({ example: 'BNB' }),
    direction: t.String({ example: 'ADDITIONAL' }),
    adjustmentAmount: t.String({ example: '5.235' }),
    currentLTV: t.String({ example: '0.235' }),
  }),
  getSapiV2LoanFlexibleLtvAdjustmentHistoryQuery: t.Object({
    loanCoin: t.Optional(t.String({ example: 'BUSD' })),
    collateralCoin: t.Optional(t.String({ example: 'BNB' })),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 5 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV2LoanFlexibleLtvAdjustmentHistoryResponse200: t.Object({
    rows: t.Array(
      t.Object({
        loanCoin: t.String({ example: 'BNB' }),
        collateralCoin: t.String({ example: 'BNB' }),
        direction: t.String({ example: 'ADDITIONAL' }),
        collateralAmount: t.String({ example: '5.75' }),
        preLTV: t.String({ example: '0.83' }),
        afterLTV: t.String({ example: '0.5' }),
        adjustTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1575018510000,
        }),
      }),
    ),
    total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
  }),
  getSapiV2LoanFlexibleLoanableDataQuery: t.Object({
    loanCoin: t.Optional(t.String({ example: 'BUSD' })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV2LoanFlexibleLoanableDataResponse200: t.Object({
    rows: t.Array(
      t.Object({
        loanCoin: t.String({ example: 'BNB' }),
        flexibleInterestRate: t.String({ example: '0.01' }),
        flexibleMinLimit: t.String({ example: '100' }),
        flexibleMaxLimit: t.String({ example: '1000000' }),
      }),
    ),
    total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
  }),
  getSapiV2LoanFlexibleCollateralDataQuery: t.Object({
    collateralCoin: t.Optional(t.String({ example: 'BNB' })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV2LoanFlexibleCollateralDataResponse200: t.Object({
    rows: t.Array(
      t.Object({
        collateralCoin: t.String({ example: 'BNB' }),
        initialLTV: t.String({ example: '0.01' }),
        marginCallLTV: t.String({ example: '0.7' }),
        liquidationLTV: t.String({ example: '0.8' }),
        maxLimit: t.String({ example: '1000000' }),
      }),
    ),
    total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
  }),
  getSapiV1PayTransactionsQuery: t.Object({
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1PayTransactionsResponse200: t.Object({
    code: t.String({ example: '000000' }),
    message: t.String({ example: 'success' }),
    data: t.Array(
      t.Object({
        orderType: t.String({
          example: 'C2C',
          description:
            'Enum：PAY(C2B Merchant Acquiring Payment), PAY_REFUND(C2B Merchant Acquiring Payment,refund), C2C(C2C Transfer Payment),CRYPTO_BOX(Crypto box), CRYPTO_BOX_RF(Crypto Box, refund), C2C_HOLDING(Transfer to new Binance user), C2C_HOLDING_RF(Transfer to new Binance user,refund), PAYOUT(B2C Disbursement Payment)',
        }),
        transactionId: t.String({ example: 'M_P_71505104267788288' }),
        transactionTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1610090460133,
        }),
        amount: t.String({
          example: '23.72469206',
          description:
            'order amount(up to 8 decimal places), positive is income, negative is expenditure',
        }),
        currency: t.String({ example: 'BNB' }),
        walletType: t.Integer({ maximum: 9007199254740991, example: 1 }),
        walletTypes: t.Array(t.Integer({ maximum: 9007199254740991 })),
        fundsDetail: t.Array(
          t.Object(
            { currency: t.String(), amount: t.String() },
            {
              example: [
                { currency: 'USDT', amount: '1.2' },
                { currency: 'ETH', amount: '0.0001' },
              ],
            },
          ),
        ),
        payerInfo: t.Object({
          name: t.String({ example: 'Jack' }),
          type: t.String({ example: 'USER' }),
          binanceId: t.String({ example: '12345678' }),
          accountId: t.String({ example: '67736251' }),
        }),
        receiverInfo: t.Object({
          name: t.String({ example: 'Alan' }),
          type: t.String({ example: 'MERCHANT' }),
          email: t.String({ example: 'alan@test.com' }),
          binanceId: t.String({ example: '34355667' }),
          accountId: t.String({ example: '21326891' }),
          countryCode: t.String({ example: '1' }),
          phoneNumber: t.String({ example: '8057651210' }),
          mobileCode: t.String({ example: 'US' }),
          extend: t.Optional(
            t.Array(
              t.Object({
                institutionName: t.String(),
                cardNumber: t.String(),
                digitalWalletId: t.String(),
              }),
            ),
          ),
        }),
      }),
    ),
    success: t.Boolean(),
  }),
  getSapiV1ConvertExchangeInfoQuery: t.Object({
    fromAsset: t.Optional(t.String({ example: 'BTC' })),
    toAsset: t.Optional(t.String({ example: 'USDT' })),
  }),
  getSapiV1ConvertExchangeInfoResponse200: t.Array(
    t.Object({
      fromAsset: t.String({ example: 'BTC' }),
      toAsset: t.String({ example: 'USDT' }),
      fromAssetMinAmount: t.String({ example: '0.0004' }),
      fromAssetMaxAmount: t.String({ example: '50' }),
      toAssetMinAmount: t.String({ example: '20' }),
      toAssetMaxAmount: t.String({ example: '2500000' }),
    }),
  ),
  getSapiV1ConvertAssetInfoQuery: t.Object({
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1ConvertAssetInfoResponse200: t.Array(
    t.Object({
      asset: t.String({ example: 'BTC' }),
      fraction: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 8,
      }),
    }),
  ),
  postSapiV1ConvertGetQuoteQuery: t.Object({
    fromAsset: t.String({ example: 'BTC' }),
    toAsset: t.String({ example: 'USDT' }),
    fromAmount: t.Optional(t.Number({ format: 'float', example: 1 })),
    toAmount: t.Optional(t.Number({ format: 'float', example: 1 })),
    validTime: t.Optional(t.String({ example: '10s' })),
    walletType: t.Optional(t.String({ example: 'SPOT' })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1ConvertGetQuoteResponse200: t.Object({
    quoteId: t.String({ example: '12415572564' }),
    ratio: t.String({ example: '38163.7' }),
    inverseRatio: t.String({ example: '0.0000262' }),
    validTimestamp: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1623319461670,
    }),
    toAmount: t.String({ example: '3816.37' }),
    fromAmount: t.String({ example: '0.1' }),
  }),
  postSapiV1ConvertAcceptQuoteQuery: t.Object({
    quoteId: t.String({ example: 1000 }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1ConvertAcceptQuoteResponse200: t.Object({
    orderId: t.String({ example: '933256278426274426' }),
    createTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1623381330472 }),
    orderStatus: t.String({ example: 'PROCESS' }),
  }),
  getSapiV1ConvertOrderStatusQuery: t.Object({
    orderId: t.Optional(t.String({ example: 1000 })),
    quoteId: t.Optional(t.String({ example: 1000 })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1ConvertOrderStatusResponse200: t.Object({
    orderId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 933256278426274400 }),
    orderStatus: t.String({ example: 'SUCCESS' }),
    fromAsset: t.String({ example: 'BTC' }),
    fromAmount: t.String({ example: '0.00054414' }),
    toAsset: t.String({ example: 'USDT' }),
    toAmount: t.String({ example: '20' }),
    ratio: t.String({ example: '36755' }),
    inverseRatio: t.String({ example: '0.00002721' }),
    createTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1623381330472 }),
  }),
  postSapiV1ConvertLimitPlaceOrderQuery: t.Object({
    baseAsset: t.String({ example: 'BUSD' }),
    quoteAsset: t.String({ example: 'USDT' }),
    limitPrice: t.Number({ format: 'double' }),
    baseAmount: t.Optional(t.Number({ format: 'double' })),
    quoteAmount: t.Optional(t.Number({ format: 'double' })),
    side: t.UnionEnum(['SELL', 'BUY'], { example: 'SELL', default: undefined }),
    walletType: t.Optional(
      t.UnionEnum(['SPOT', 'FUNDING', 'SPOT_FUNDING'], { example: 'SPOT', default: undefined }),
    ),
    expiredType: t.Optional(
      t.UnionEnum(['1_D', '3_D', '7_D', '30_D'], { example: '1_D', default: undefined }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1ConvertLimitPlaceOrderResponse200: t.Object({
    orderId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: '1603680255057330400',
    }),
    status: t.String({ example: 'PROCESS' }),
  }),
  postSapiV1ConvertLimitCancelOrderQuery: t.Object({
    orderId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1603680255057330400,
    }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1ConvertLimitCancelOrderResponse200: t.Object({
    orderId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1603680255057330400,
    }),
    status: t.String({ example: 'CANCELED' }),
  }),
  getSapiV1ConvertLimitQueryOpenOrdersQuery: t.Object({
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1ConvertLimitQueryOpenOrdersResponse200: t.Object({
    list: t.Array(
      t.Object({
        quoteId: t.String({ example: '18sdf87kh9df' }),
        orderId: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: '1603680255057330400',
        }),
        orderStatus: t.String({ example: 'SUCCESS' }),
        fromAsset: t.String({ example: 'BNB' }),
        fromAmount: t.String({ example: '10' }),
        toAsset: t.String({ example: 'USDT' }),
        toAmount: t.String({ example: '2317.89' }),
        ratio: t.String({ example: '231.789' }),
        inverseRatio: t.String({ example: '0.00431427' }),
        createTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1614089498000,
        }),
        expiredTimestamp: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1614099498000,
        }),
      }),
    ),
  }),
  getSapiV1ConvertTradeFlowQuery: t.Object({
    startTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1624248872184 }),
    endTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1624248872185 }),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1ConvertTradeFlowResponse200: t.Object({
    list: t.Array(
      t.Object({
        quoteId: t.String({ example: 'f3b91c525b2644c7bc1e1cd31b6e1aa6' }),
        orderId: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 940708407462087200,
        }),
        orderStatus: t.String({ example: 'SUCCESS' }),
        fromAsset: t.String({ example: 'USDT' }),
        fromAmount: t.String({ example: '20' }),
        toAsset: t.String({ example: 'BNB' }),
        toAmount: t.String({ example: '0.06154036' }),
        ratio: t.String({ example: '0.00307702', description: 'price ratio' }),
        inverseRatio: t.String({ example: '324.99', description: 'inverse price' }),
        createTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1624248872184,
        }),
      }),
    ),
    startTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1623824139000 }),
    endTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1626416139000 }),
    limit: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    moreData: t.Boolean({ example: false }),
  }),
  getSapiV1RebateTaxQueryQuery: t.Object({
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1RebateTaxQueryResponse200: t.Object({
    status: t.String({ example: 'OK' }),
    type: t.String({ example: 'GENERAL' }),
    code: t.String({ example: '000000000' }),
    data: t.Object({
      page: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
      totalRecords: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 2,
      }),
      totalPageNum: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
      }),
      data: t.Array(
        t.Object({
          asset: t.String({ example: 'USDT' }),
          type: t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            example: 1,
            description: 'rebate type：1 is commission rebate，2 is referral kickback',
          }),
          amount: t.String({ example: '0.0001126' }),
          updateTime: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1637651320000,
          }),
        }),
      ),
    }),
  }),
  getSapiV1NftHistoryTransactionsQuery: t.Object({
    orderType: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 1,
    }),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 50 }),
    ),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1NftHistoryTransactionsResponse200: t.Object({
    total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    list: t.Array(
      t.Object({
        orderNo: t.String({
          example: '1_470502070600699904',
          description:
            '0: purchase order, 1: sell order, 2: royalty income, 3: primary market order, 4: mint fee',
        }),
        tokens: t.Array(
          t.Object({
            network: t.String({ example: 'BSC' }),
            tokenId: t.String({ example: '216000000496' }),
            contractAddress: t.String({ example: 'MYSTERY_BOX0000087' }),
          }),
        ),
        tradeTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1626941236000,
        }),
        tradeAmount: t.String({ example: '19.60000000' }),
        tradeCurrency: t.String({ example: 'BNB' }),
      }),
    ),
  }),
  getSapiV1NftHistoryDepositQuery: t.Object({
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 50 }),
    ),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1NftHistoryDepositResponse200: t.Object({
    total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    list: t.Array(
      t.Object({
        network: t.String({ example: 'ETH' }),
        txID: t.Union([t.Integer({ maximum: 9007199254740991, example: null }), t.Null()]),
        contractAdrress: t.String({ example: '0xe507c961ee127d4439977a61af39c34eafee0dc6' }),
        tokenId: t.String({ example: '10014' }),
        timestamp: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1629986047000,
        }),
      }),
    ),
  }),
  getSapiV1NftHistoryWithdrawQuery: t.Object({
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 50 }),
    ),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1NftHistoryWithdrawResponse200: t.Object({
    total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 178 }),
    list: t.Array(
      t.Object({
        network: t.String({ example: 'ETH' }),
        txID: t.String({
          example: '0x2be5eed31d787fdb4880bc631c8e76bdfb6150e137f5cf1732e0416ea206f57f',
        }),
        contractAdrress: t.String({ example: '0xe507c961ee127d4439977a61af39c34eafee0dc6' }),
        tokenId: t.String({ example: '1000001247' }),
        timestamp: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1633674433000,
        }),
        fee: t.Number({ example: 0.1 }),
        feeAsset: t.String({ example: 'ETH' }),
      }),
    ),
  }),
  getSapiV1NftUserGetAssetQuery: t.Object({
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 50 }),
    ),
    page: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1NftUserGetAssetResponse200: t.Object({
    total: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 347 }),
    list: t.Array(
      t.Object({
        network: t.String({ example: 'BSC' }),
        contractAddress: t.String({ example: 'REGULAR11234567891779' }),
        tokenId: t.String({ example: '100900000017' }),
      }),
    ),
  }),
  postSapiV1GiftcardCreateCodeQuery: t.Object({
    token: t.String(),
    amount: t.Number({ format: 'double' }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1GiftcardCreateCodeResponse200: t.Object({
    code: t.String({ example: '000000' }),
    message: t.String({ example: 'success' }),
    data: t.Object({
      referenceNo: t.String({ example: '0033002327977405' }),
      code: t.String({ example: 'AOGANK3NB4GIT3C6' }),
      expiredTime: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1727417154000,
      }),
    }),
    success: t.Boolean(),
  }),
  postSapiV1GiftcardRedeemCodeQuery: t.Object({
    code: t.String(),
    externalUid: t.Optional(t.String()),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1GiftcardRedeemCodeResponse200: t.Object({
    code: t.String({ example: '000000' }),
    message: t.String({ example: 'success' }),
    data: t.Object({
      token: t.String({ example: 'BNB' }),
      amount: t.String({ example: '10' }),
      referenceNo: t.String({ example: '0033002327977405' }),
      identityNo: t.String({ example: '10316281761814589440' }),
    }),
    success: t.Boolean(),
  }),
  getSapiV1GiftcardVerifyQuery: t.Object({
    referenceNo: t.String(),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1GiftcardVerifyResponse200: t.Object({
    code: t.String({ example: '000000' }),
    message: t.String({ example: 'success' }),
    data: t.Object({
      valid: t.Boolean(),
      token: t.String({ example: 'BNB' }),
      amount: t.String({ example: '0.00000001' }),
    }),
    success: t.Boolean(),
  }),
  getSapiV1GiftcardCryptographyRsaPublicKeyQuery: t.Object({
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1GiftcardCryptographyRsaPublicKeyResponse200: t.Object({
    code: t.String({ example: '000000' }),
    message: t.String({ example: 'success' }),
    data: t.String({
      example:
        'MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCXBBVKLAc1GQ5FsIFFqOHrPTox5noBONIKr+IAedTR9FkVxq6e65updEbfdhRNkMOeYIO2i0UylrjGC0X8YSoIszmrVHeV0l06Zh1oJuZos1+7N+WLuz9JvlPaawof3GUakTxYWWCa9+8KIbLKsoKMdfS96VT+8iOXO3quMGKUmQIDAQAB',
    }),
    success: t.Boolean({ example: true }),
  }),
  postSapiV1GiftcardBuyCodeQuery: t.Object({
    baseToken: t.String(),
    faceToken: t.String(),
    baseTokenAmount: t.Number({ format: 'double' }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1GiftcardBuyCodeResponse200: t.Object({
    code: t.String({ example: '000000' }),
    message: t.String({ example: 'success' }),
    data: t.Object({
      referenceNo: t.String({ example: '0033002327977405' }),
      code: t.String({ example: 'AOGANK3NB4GIT3C6' }),
      expiredTime: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1727417154000,
      }),
    }),
    success: t.Boolean(),
  }),
  getSapiV1GiftcardBuyCodeTokenLimitQuery: t.Object({
    baseToken: t.String(),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1GiftcardBuyCodeTokenLimitResponse200: t.Object({
    code: t.String({ example: '000000' }),
    message: t.String({ example: 'success' }),
    data: t.Object({
      coin: t.Optional(t.String({ example: 'BNB' })),
      fromMin: t.Optional(t.String({ example: '0.01' })),
      fromMax: t.Optional(t.String({ example: '1' })),
    }),
    success: t.Boolean(),
  }),
  getSapiV1LendingAutoInvestTargetAssetListQuery: t.Object({
    targetAsset: t.Optional(t.String()),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1LendingAutoInvestTargetAssetListResponse200: t.Object({
    targetAssets: t.Optional(t.String({ example: 'BTC' })),
    autoInvestAssetList: t.Optional(
      t.Array(
        t.Object({
          targetAsset: t.String({ example: 'BTC' }),
          roiAndDimensionTypeList: t.Array(
            t.Object({
              simulateRoi: t.String({ example: '5.004' }),
              dimensionValue: t.String({ example: '3' }),
              dimensionUnit: t.String({ example: 'year' }),
            }),
          ),
        }),
      ),
    ),
  }),
  getSapiV1LendingAutoInvestTargetAssetRoiListQuery: t.Object({
    targetAsset: t.String({ example: 'BTC' }),
    hisRoiType: t.String({ example: 'FIVE_YEAR' }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1LendingAutoInvestTargetAssetRoiListResponse200: t.Array(
    t.Object({
      date: t.String({ example: '1648378800000' }),
      simulateRoi: t.String({ example: '1.75' }),
    }),
  ),
  getSapiV1LendingAutoInvestAllAssetQuery: t.Object({
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1LendingAutoInvestAllAssetResponse200: t.Object({
    targetAssets: t.Array(t.String({ example: ['BTC', 'BNB'] })),
    sourceAssets: t.Array(t.String({ example: ['BTC', 'BNB'] })),
  }),
  getSapiV1LendingAutoInvestSourceAssetListQuery: t.Object({
    targetAsset: t.Optional(t.String({ example: 'BTC' })),
    indexId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 })),
    usageType: t.String({ example: 'RECURRING' }),
    flexibleAllowedToUse: t.Optional(t.Boolean({ example: true })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1LendingAutoInvestSourceAssetListResponse200: t.Object({
    feeRate: t.String({ example: '0.002' }),
    sourceAssets: t.Array(
      t.Object({
        sourceAsset: t.String({ example: 'USDT' }),
        assetMinAmount: t.String({ example: '0.1' }),
        assetMaxAmount: t.String({ example: '1000000' }),
        scale: t.String({ example: '2' }),
        flexibleAmount: t.String({ example: '1111' }),
      }),
    ),
  }),
  postSapiV1LendingAutoInvestPlanAddQuery: t.Object({
    sourceType: t.UnionEnum(['MAIN_SITE', 'TR'], { example: 'MAIN_SITE', default: undefined }),
    requestId: t.Optional(t.String()),
    planType: t.UnionEnum(['SINGLE', 'PORTFOLIO', 'INDEX'], {
      example: 'SINGLE',
      default: undefined,
    }),
    IndexId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    subscriptionAmount: t.Number({ format: 'float' }),
    subscriptionCycle: t.UnionEnum(
      ['H1', 'H4', 'H8', 'H12', 'WEEKLY', 'DAILY', 'MONTHLY', 'BI_WEEKLY'],
      { default: undefined },
    ),
    subscriptionStartDay: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    subscriptionStartWeekday: t.Optional(
      t.UnionEnum(['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'], { default: undefined }),
    ),
    subscriptionStartTime: t.Integer({ maximum: 9007199254740991 }),
    sourceAsset: t.String({ example: 'USDT' }),
    flexibleAllowedToUse: t.Optional(t.Boolean({ example: true })),
    details: t.Array(
      t.Object({
        targetAsset: t.Optional(t.String({ example: 'BTC' })),
        percentage: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1LendingAutoInvestPlanAddResponse200: t.Object({
    planId: t.Integer({ maximum: 9007199254740991, example: 12345 }),
    nextExecutionDateTime: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1648378800000,
    }),
  }),
  postSapiV1LendingAutoInvestPlanEditQuery: t.Object({
    planId: t.Integer({ maximum: 9007199254740991 }),
    subscriptionAmount: t.Number({ format: 'float' }),
    subscriptionCycle: t.UnionEnum(
      ['H1', 'H4', 'H8', 'H12', 'WEEKLY', 'DAILY', 'MONTHLY', 'BI_WEEKLY'],
      { default: undefined },
    ),
    subscriptionStartDay: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    subscriptionStartWeekday: t.Optional(
      t.UnionEnum(['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'], { default: undefined }),
    ),
    subscriptionStartTime: t.Integer({ maximum: 9007199254740991 }),
    sourceAsset: t.String({ example: 'USDT' }),
    flexibleAllowedToUse: t.Optional(t.Boolean({ example: true })),
    details: t.Optional(
      t.Array(
        t.Object({
          targetAsset: t.Optional(t.String({ example: 'BTC' })),
          percentage: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
        }),
      ),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1LendingAutoInvestPlanEditResponse200: t.Object({
    planId: t.Integer({ maximum: 9007199254740991, example: 12345 }),
    nextExecutionDateTime: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1648378800000,
    }),
  }),
  postSapiV1LendingAutoInvestPlanEditStatusQuery: t.Object({
    planId: t.Integer({ maximum: 9007199254740991 }),
    status: t.UnionEnum(['ONGOING', 'PAUSED', 'REMOVED'], { default: undefined }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1LendingAutoInvestPlanEditStatusResponse200: t.Object({
    planId: t.Integer({ maximum: 9007199254740991, example: 12345 }),
    nextExecutionDateTime: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 1648378800000,
    }),
    status: t.String({ example: 'ONGOING' }),
  }),
  getSapiV1LendingAutoInvestPlanListQuery: t.Object({
    planType: t.String(),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1LendingAutoInvestPlanListResponse200: t.Object({
    planValueInUSD: t.String({ example: '123' }),
    planValueInBTC: t.String({ example: '0.1' }),
    pnlInUSD: t.String({ example: '120' }),
    roi: t.String({ example: '2.3' }),
    plan: t.Array(
      t.Object({
        planId: t.Integer({ maximum: 9007199254740991, example: 12345 }),
        planType: t.String({ example: 'SINGLE' }),
        editAllowed: t.String({ example: 'true' }),
        creationDateTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1648378800000,
        }),
        firstExecutionDateTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1648378800000,
        }),
        nextExecutionDateTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1648378800000,
        }),
        status: t.String({ example: 'ONGOING' }),
        lastUpdatedDateTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1648378800000,
        }),
        targetAsset: t.String({ example: 'BTC' }),
        totalTargetAmount: t.String({ example: '0.111' }),
        sourceAsset: t.String({ example: 'BUSD' }),
        totalInvestedInUSD: t.String({ example: '4.555' }),
        subscriptionAmount: t.String({ example: '0.1' }),
        subscriptionCycle: t.String({ example: 'WEEKLY' }),
        subscriptionStartDay: t.String({ example: '1' }),
        subscriptionStartWeekday: t.String({ example: 'MON' }),
        subscriptionStartTime: t.String({ example: '1' }),
        sourceWallet: t.String({ example: 'SPOT_WALLET' }),
        flexibleAllowedToUse: t.String({ example: 'false' }),
        planValueInUSD: t.String({ example: '101.2' }),
        pnlInUSD: t.String({ example: '101.2' }),
        roi: t.String({ example: '1.02' }),
      }),
    ),
  }),
  getSapiV1LendingAutoInvestPlanIdQuery: t.Object({
    planId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    requestId: t.Optional(t.String()),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1LendingAutoInvestPlanIdResponse200: t.Object({
    planValueInUSD: t.Optional(t.String({ example: '123' })),
    planValueInBTC: t.Optional(t.String({ example: '0.1' })),
    pnlInUSD: t.Optional(t.String({ example: '120' })),
    roi: t.Optional(t.String({ example: '2.3' })),
    plan: t.Optional(
      t.Array(
        t.Object({
          planId: t.Integer({ maximum: 9007199254740991, example: 12345 }),
          planType: t.String({ example: 'SINGLE' }),
          editAllowed: t.String({ example: 'true' }),
          flexibleAllowedToUse: t.String({ example: 'false' }),
          creationDateTime: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1648378800000,
          }),
          firstExecutionDateTime: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1648378800000,
          }),
          nextExecutionDateTime: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1648378800000,
          }),
          status: t.String({ example: 'ONGOING' }),
          targetAsset: t.String({ example: 'BTC' }),
          sourceAsset: t.String({ example: 'BUSD' }),
          totalInvestedInUSD: t.String({ example: '4.555' }),
          planValueInUSD: t.String({ example: '101.2' }),
          pnlInUSD: t.String({ example: '101.2' }),
          roi: t.String({ example: '1.02' }),
          details: t.Array(
            t.Object({
              targetAsset: t.String({ example: 'ADA' }),
              averagePriceInUSD: t.String({ example: '3.4' }),
              totalInvestedInUSD: t.String({ example: '222.21' }),
              purchasedAmount: t.String({ example: '122.12345678' }),
              purchasedAmountUnit: t.String({ example: 'ADA' }),
              pnlInUSD: t.String({ example: '109.2' }),
              roi: t.String({ example: '0.1' }),
              percentage: t.String({ example: '50' }),
              assetStatus: t.String({ example: 'ACTIVE' }),
              availableAmount: t.String({ example: '122.12345678' }),
              availableAmountUnit: t.String({ example: 'ADA' }),
              redeemedAmout: t.String({ example: '122.12345678' }),
              redeemedAmoutUnit: t.String({ example: 'ADA' }),
              assetValueInUSD: t.String({ example: '101.2' }),
            }),
          ),
        }),
      ),
    ),
  }),
  getSapiV1LendingAutoInvestHistoryListQuery: t.Object({
    planId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    targetAsset: t.Optional(t.Number({ format: 'int64' })),
    planType: t.Optional(
      t.UnionEnum(['SINGLE', 'PORTFOLIO', 'INDEX', 'ALL'], { default: undefined }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1LendingAutoInvestHistoryListResponse200: t.Array(
    t.Object({
      id: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 12345 }),
      targetAsset: t.String({ example: 'BTC' }),
      planType: t.String({ example: 'SINGLE' }),
      planName: t.String({ example: 'BTC' }),
      planId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1234 }),
      transactionDateTime: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1648378800000,
      }),
      transactionStatus: t.String({ example: 'SUCCESS' }),
      failedType: t.String({ example: 'INSUFFICIENT_BALANCE' }),
      sourceAsset: t.String({ example: 'BUSD' }),
      sourceAssetAmount: t.String({ example: '297.12345' }),
      targetAssetAmount: t.String({ example: '297.12345' }),
      sourceWallet: t.String({ example: 'SPOT_WALLET' }),
      flexibleUsed: t.String({ example: 'false' }),
      transactionFee: t.String({ example: '0.002' }),
      transactionFeeUnit: t.String({ example: 'BUSD' }),
      executionPrice: t.String({ example: '2342' }),
      executionType: t.String({ example: 'RECURRING' }),
      subscriptionCycle: t.String({ example: 'WEEKLY' }),
    }),
  ),
  getSapiV1LendingAutoInvestIndexInfoQuery: t.Object({
    indexId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1LendingAutoInvestIndexInfoResponse200: t.Object({
    indexId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
    indexName: t.String({ example: 'BINANCE TOP 10 EW' }),
    status: t.String({ example: 'RUNNING' }),
    assetAllocation: t.Array(
      t.Object({
        targetAsset: t.String({ example: 'ADA' }),
        allocation: t.String({ example: '10' }),
      }),
    ),
  }),
  getSapiV1LendingAutoInvestIndexUserSummaryQuery: t.Object({
    indexId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1LendingAutoInvestIndexUserSummaryResponse200: t.Object({
    indexId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
    totalInvestedInUSD: t.String({ example: '114.555' }),
    currentInvestedInUSD: t.String({ example: '101.2', description: 'current invest' }),
    pnlInUSD: t.String({
      example: '101.2',
      description: 'PNL of the plan in USD based on current amount',
    }),
    roi: t.String({ example: '1.023', description: 'ROI of the plan based on current amount' }),
    assetAllocation: t.Array(
      t.Object({
        targetAsset: t.String({ example: 'ADA', description: 'for pie chart' }),
        allocation: t.String({ example: '10' }),
      }),
    ),
    details: t.Array(
      t.Object({
        targetAsset: t.String({ example: 'ADA' }),
        averagePriceInUSD: t.String({
          example: '3.4',
          description: 'average price of the asset in USD',
        }),
        totalInvestedInUSD: t.String({
          example: '222.21',
          description: 'total source asset invested for this target asset in equivilent of USD',
        }),
        currentInvestedInUSD: t.String({ example: '101.2', description: 'current invest' }),
        purchasedAmount: t.String({
          example: '122.2',
          description: 'purchased amount of target asset',
        }),
        pnlInUSD: t.String({ example: '109.2', description: 'PNL denominated in USD' }),
        roi: t.String({ example: '0.2', description: 'ROI calculated in decimal' }),
        percentage: t.String({
          example: '10',
          description: "asset allocation in the plan. If it's single plan, then it's 100",
        }),
        availableAmount: t.String({ example: '122.12345678' }),
        redeemedAmount: t.String({ example: '122' }),
        assetValueInUSD: t.String({ example: '101' }),
      }),
    ),
  }),
  postSapiV1LendingAutoInvestOneOffQuery: t.Object({
    sourceType: t.String({ example: 'MAIN_SITE' }),
    requestId: t.Optional(t.String({ example: 'TR12354859' })),
    subscriptionAmount: t.Number({ format: 'float', example: 10.1 }),
    sourceAsset: t.String({ example: 'USDT' }),
    flexibleAllowedToUse: t.Optional(t.Boolean({ example: true })),
    planId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 12345 })),
    indexId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 })),
    details: t.Optional(
      t.Array(
        t.Object({
          targetAsset: t.Optional(t.String({ example: 'BTC' })),
          percentage: t.Optional(t.Integer({ maximum: 9007199254740991, example: 40 })),
        }),
      ),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1LendingAutoInvestOneOffResponse200: t.Object({
    transactionId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 12345 }),
    waitSecond: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 5,
    }),
  }),
  getSapiV1LendingAutoInvestOneOffStatusQuery: t.Object({
    transactionId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 12345 }),
    requestId: t.Optional(t.String({ example: 'TR12354859' })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1LendingAutoInvestOneOffStatusResponse200: t.Object({
    transactionId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 12345 }),
    status: t.String({ example: 'SUCCESS' }),
  }),
  postSapiV1LendingAutoInvestRedeemQuery: t.Object({
    indexId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 123456 }),
    requestId: t.Optional(t.String({ example: 'TR12354859' })),
    redemptionPercentage: t.Integer({ maximum: 9007199254740991, example: 10 }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1LendingAutoInvestRedeemResponse200: t.Object({
    redemptionId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 12345 }),
  }),
  getSapiV1LendingAutoInvestRedeemHistoryQuery: t.Object({
    requestId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 12345 }),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    asset: t.Optional(t.String({ example: 'BTC' })),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1LendingAutoInvestRedeemHistoryResponse200: t.Array(
    t.Object({
      indexId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
      indexName: t.String({ example: 'BINANCE TOP 10 EW' }),
      redemptionId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 11 }),
      status: t.String({ example: 'SUCCESS' }),
      asset: t.String({ example: 'BTC' }),
      amount: t.String({ example: '0.005' }),
      redemptionDateTime: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1648378800000,
      }),
      transactionFee: t.String({ example: '0' }),
      transactionFeeUnit: t.String({ example: 'USDT' }),
    }),
  ),
  getSapiV1LendingAutoInvestRebalanceHistoryQuery: t.Object({
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1LendingAutoInvestRebalanceHistoryResponse200: t.Array(
    t.Object({
      indexId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
      indexName: t.String({ example: 'BINANCE TOP 10 EW' }),
      rebalanceId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 11 }),
      status: t.String({ example: 'SUCCESS' }),
      rebalanceFee: t.String({ example: '10' }),
      rebalanceFeeUnit: t.String({ example: 'USDT' }),
      transactionDetails: t.Array(
        t.Object({
          asset: t.String({ example: 'BTC' }),
          transactionDateTime: t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 1648378800000,
          }),
          rebalanceDirection: t.String({ example: 'BUY' }),
          rebalanceAmount: t.String({ example: '0.005' }),
        }),
      ),
    }),
  ),
  postSapiV2EthStakingEthStakeQuery: t.Object({
    amount: t.Number({ format: 'double' }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV2EthStakingEthStakeResponse200: t.Object({
    success: t.Boolean({ example: true }),
    wbethAmount: t.String({ example: '0.23092091' }),
    conversionRatio: t.String({ example: '1.001212342342', description: 'ETH amount per 1 WBETH' }),
  }),
  postSapiV1EthStakingEthRedeemQuery: t.Object({
    asset: t.Optional(t.String()),
    amount: t.Number({ format: 'double' }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1EthStakingEthRedeemResponse200: t.Object({
    success: t.Boolean({ example: true }),
    arrivalTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1575018510000 }),
    ethAmount: t.String({ example: '0.23092091' }),
    conversionRatio: t.String({ example: '1.00121234' }),
  }),
  getSapiV1EthStakingEthHistoryStakingHistoryQuery: t.Object({
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1EthStakingEthHistoryStakingHistoryResponse200: t.Object({
    rows: t.Array(
      t.Object({
        time: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1575018510000 }),
        asset: t.String({ example: 'ETH' }),
        amount: t.String({ example: '21312.23223' }),
        status: t.String({ example: 'SUCCESS', description: 'PENDING, SUCCESS, FAILED' }),
        distributeAmount: t.String({ example: '21286.42584' }),
        conversionRatio: t.String({ example: '1.00121234' }),
      }),
    ),
    total: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
  }),
  getSapiV1EthStakingEthHistoryRedemptionHistoryQuery: t.Object({
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1EthStakingEthHistoryRedemptionHistoryResponse200: t.Object({
    rows: t.Array(
      t.Object({
        time: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1575018510000 }),
        arrivalTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1575018510000,
        }),
        asset: t.String({ example: 'BETH' }),
        amount: t.String({ example: '21312.23223' }),
        status: t.String({ example: 'SUCCESS', description: 'PENDING, SUCCESS, FAILED' }),
        distributeAsset: t.String({ example: 'ETH' }),
        distributeAmount: t.String({ example: '21338.0699' }),
        conversionRatio: t.String({ example: '1.00121234' }),
      }),
    ),
    total: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
  }),
  getSapiV1EthStakingEthHistoryRewardsHistoryQuery: t.Object({
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1EthStakingEthHistoryRewardsHistoryResponse200: t.Object({
    rows: t.Array(
      t.Object({
        time: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1575018510000 }),
        asset: t.String({ example: 'ETH' }),
        holding: t.String({ example: '2.3223', description: 'BETH holding balance' }),
        amount: t.String({ example: '0.23223', description: 'Distributed rewards' }),
        annualPercentageRate: t.String({ example: '0.5', description: '0.5 means 50% here' }),
        status: t.String({ example: 'SUCCESS' }),
      }),
    ),
    total: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
  }),
  getSapiV1EthStakingEthQuotaQuery: t.Object({
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1EthStakingEthQuotaResponse200: t.Object({
    leftStakingPersonalQuota: t.String({
      example: '1000',
      description: 'Show min(Daily available limit, total personal staking quota)',
    }),
    leftRedemptionPersonalQuota: t.String({
      example: '1000',
      description: 'Show min(Daily personal redeem quota, total redemption limit)',
    }),
  }),
  getSapiV1EthStakingEthHistoryRateHistoryQuery: t.Object({
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1EthStakingEthHistoryRateHistoryResponse200: t.Object({
    rows: t.Array(
      t.Object({
        annualPercentageRate: t.String({ example: '0.5', description: 'BETH APR' }),
        exchangeRate: t.String({ example: '1.00121234', description: 'BETH value per 1 WBETH' }),
        time: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1575018510000 }),
      }),
    ),
    total: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
  }),
  getSapiV2EthStakingAccountQuery: t.Object({
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV2EthStakingAccountResponse200: t.Object({
    holdingInETH: t.String({ example: '1.22330928' }),
    holdings: t.Object({
      wbethAmount: t.String({ example: '1.10928781' }),
      bethAmount: t.String({ example: '1.90002112' }),
    }),
    thirtyDaysProfitInETH: t.String({ example: '0.22330928' }),
    profit: t.Object({
      amountFromWBETH: t.String({ example: '0.12330928' }),
      amountFromBETH: t.String({ example: '0.1' }),
    }),
  }),
  postSapiV1EthStakingWbethWrapQuery: t.Object({
    amount: t.Number({ format: 'double' }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1EthStakingWbethWrapResponse200: t.Object({
    success: t.Boolean({ example: true }),
    wbethAmount: t.String({ example: '0.22330928' }),
    exchangeRate: t.String({ example: '1.001212343432' }),
  }),
  getSapiV1EthStakingWbethHistoryWrapHistoryQuery: t.Object({
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1EthStakingWbethHistoryWrapHistoryResponse200: t.Object({
    rows: t.Array(
      t.Object({
        time: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1575018510000 }),
        fromAsset: t.String({ example: 'BETH' }),
        fromAmount: t.String({ example: '21312.23223' }),
        toAsset: t.String({ example: 'WBETH' }),
        toAmount: t.String({ example: '21312.23223' }),
        exchangeRate: t.String({ example: '1.01243253', description: 'BETH amount per 1 WBETH' }),
        status: t.String({ example: 'SUCCESS', description: 'PENDING, SUCCESS, FAILED' }),
      }),
    ),
    total: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
  }),
  getSapiV1EthStakingWbethHistoryUnwrapHistoryQuery: t.Object({
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1EthStakingWbethHistoryUnwrapHistoryResponse200: t.Object({
    rows: t.Array(
      t.Object({
        time: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1575018510000 }),
        fromAsset: t.String({ example: 'WBETH' }),
        fromAmount: t.String({ example: '21312.23223' }),
        toAsset: t.String({ example: 'BETH' }),
        toAmount: t.String({ example: '21312.23223' }),
        exchangeRate: t.String({ example: '1.01243253', description: 'BETH amount per 1 WBETH' }),
        status: t.String({ example: 'SUCCESS', description: 'PENDING, SUCCESS, FAILED' }),
      }),
    ),
    total: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
  }),
  getSapiV1EthStakingEthHistoryWbethRewardsHistoryQuery: t.Object({
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1EthStakingEthHistoryWbethRewardsHistoryResponse200: t.Object({
    estRewardsInETH: t.String({ example: '1.23230920' }),
    rows: t.Array(
      t.Object({
        time: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1575018510000 }),
        amountInETH: t.String({
          example: '0.23223',
          description: 'Estimated rewards accrued within WBETH',
        }),
        holding: t.String({ example: '2.3223', description: 'WBETH holding balance' }),
        holdingInETH: t.String({ example: '2.4231' }),
        annualPercentageRate: t.String({ example: '0.5' }),
      }),
    ),
    total: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
  }),
  getSapiV1CopyTradingFuturesUserStatusQuery: t.Object({
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1CopyTradingFuturesUserStatusResponse200: t.Object({
    code: t.String({ example: '000000' }),
    message: t.String({ example: 'success' }),
    data: t.Object({
      isLeadTrader: t.Boolean({ example: true }),
      time: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1717382310843 }),
    }),
    success: t.Boolean({ example: true }),
  }),
  getSapiV1CopyTradingFuturesLeadSymbolQuery: t.Object({
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1CopyTradingFuturesLeadSymbolResponse200: t.Object({
    code: t.String({ example: '000000' }),
    message: t.String({ example: 'success' }),
    data: t.Object({
      symbol: t.String({ example: 'BTCUSDT' }),
      baseAsset: t.String({ example: 'BTC' }),
      quoteAsset: t.String({ example: 'USDT' }),
    }),
  }),
  getSapiV1SimpleEarnFlexibleListQuery: t.Object({
    asset: t.Optional(t.String({ example: 'BTC' })),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1SimpleEarnFlexibleListResponse200: t.Object({
    rows: t.Array(
      t.Object({
        asset: t.String({ example: 'BTC' }),
        latestAnnualPercentageRate: t.String({ example: '0.05000000' }),
        tierAnnualPercentageRate: t.Object({
          '0-5BTC': t.Number({ format: 'double', example: 0.05 }),
          '5-10BTC': t.Number({ format: 'double', example: 0.03 }),
        }),
        airDropPercentageRate: t.String({ example: '0.05000000' }),
        canPurchase: t.Boolean({ example: true }),
        canRedeem: t.Boolean({ example: true }),
        isSoldOut: t.Boolean({ example: true }),
        hot: t.Boolean({ example: true }),
        minPurchaseAmount: t.String({ example: '0.01000000' }),
        productId: t.String({ example: 'BTC001' }),
        subscriptionStartTime: t.String({ example: '1646182276000' }),
        status: t.String({ example: 'PURCHASING' }),
      }),
    ),
    total: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
  }),
  getSapiV1SimpleEarnLockedListQuery: t.Object({
    asset: t.Optional(t.String({ example: 'BNB' })),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1SimpleEarnLockedListResponse200: t.Object({
    rows: t.Array(
      t.Object({
        projectId: t.String({ example: 'BNB' }),
        detail: t.Object({
          asset: t.String({ example: 'AXS' }),
          rewardAsset: t.String({ example: 'AXS' }),
          duration: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 90 }),
          renewable: t.Boolean({ example: true }),
          isSoldOut: t.Boolean({ example: true }),
          apr: t.String({ example: '1.2069' }),
          status: t.String({ example: 'CREATED' }),
          subscriptionStartTime: t.String({ example: '1646182276000' }),
          extraRewardAsset: t.String({ example: 'BNB' }),
          extraRewardAPR: t.String({ example: '0.23' }),
        }),
        quota: t.Object({
          totalPersonalQuota: t.String({ example: '2' }),
          minimum: t.String({ example: '0.001' }),
        }),
      }),
    ),
    total: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
  }),
  postSapiV1SimpleEarnFlexibleSubscribeQuery: t.Object({
    productId: t.String(),
    amount: t.Number({ format: 'double' }),
    autoSubscribe: t.Optional(t.Boolean()),
    sourceAccount: t.Optional(t.String()),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1SimpleEarnFlexibleSubscribeResponse200: t.Object({
    purchaseId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 40607 }),
    success: t.Boolean({ example: true }),
  }),
  postSapiV1SimpleEarnLockedSubscribeQuery: t.Object({
    projectId: t.String(),
    amount: t.Number({ format: 'double' }),
    autoSubscribe: t.Optional(t.Boolean()),
    sourceAccount: t.Optional(t.String()),
    redeemTo: t.Optional(t.UnionEnum(['SPOT', 'FLEXIBLE'], { default: undefined })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1SimpleEarnLockedSubscribeResponse200: t.Object({
    purchaseId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 40607 }),
    positionId: t.String({ example: '12345' }),
    success: t.Boolean({ example: true }),
  }),
  postSapiV1SimpleEarnFlexibleRedeemQuery: t.Object({
    productId: t.String(),
    redeemAll: t.Optional(t.Boolean()),
    amount: t.Optional(t.Number({ format: 'double' })),
    destAccount: t.Optional(t.String()),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1SimpleEarnFlexibleRedeemResponse200: t.Object({
    redeemId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 40607 }),
    success: t.Boolean({ example: true }),
  }),
  postSapiV1SimpleEarnLockedRedeemQuery: t.Object({
    positionId: t.String(),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1SimpleEarnLockedRedeemResponse200: t.Object({
    redeemId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 40607 }),
    success: t.Boolean({ example: true }),
  }),
  getSapiV1SimpleEarnFlexiblePositionQuery: t.Object({
    asset: t.Optional(t.String()),
    productId: t.Optional(t.String()),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1SimpleEarnFlexiblePositionResponse200: t.Object({
    rows: t.Array(
      t.Object({
        totalAmount: t.String({ example: '75.46000000' }),
        tierAnnualPercentageRate: t.Object({
          '0-5BTC': t.Number({ format: 'double', example: 0.05 }),
          '5-10BTC': t.Number({ format: 'double', example: 0.03 }),
        }),
        latestAnnualPercentageRate: t.String({ example: '0.02599895' }),
        yesterdayAirdropPercentageRate: t.String({ example: '0.02599895' }),
        asset: t.String({ example: 'USDT' }),
        airDropAsset: t.String({ example: 'BETH' }),
        canRedeem: t.Boolean({ example: true }),
        collateralAmount: t.String({ example: '232.23123213' }),
        productId: t.String({ example: 'USDT001' }),
        yesterdayRealTimeRewards: t.String({ example: '0.10293829' }),
        cumulativeBonusRewards: t.String({ example: '0.22759183' }),
        cumulativeRealTimeRewards: t.String({ example: '0.22759183' }),
        cumulativeTotalRewards: t.String({ example: '0.45459183' }),
        autoSubscribe: t.Boolean({ example: true }),
      }),
    ),
    total: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
  }),
  getSapiV1SimpleEarnLockedPositionQuery: t.Object({
    asset: t.Optional(t.String()),
    positionId: t.Optional(t.String()),
    projectId: t.Optional(t.String()),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1SimpleEarnLockedPositionResponse200: t.Object({
    rows: t.Array(
      t.Object({
        positionId: t.String({ example: '123123' }),
        parentPositionId: t.String({ example: '123122' }),
        projectId: t.String({ example: 'Axs*90' }),
        asset: t.String({ example: 'AXS' }),
        amount: t.String({ example: '122.09202928' }),
        purchaseTime: t.String({ example: '1646182276000' }),
        duration: t.String({ example: '60' }),
        accrualDays: t.String({ example: '4' }),
        rewardAsset: t.String({ example: 'AXS' }),
        APY: t.String({ example: '0.23' }),
        rewardAmt: t.String({ example: '5.17181528', description: 'Earned amount' }),
        extraRewardAsset: t.String({
          example: 'BNB',
          description: 'Rewards assets of extra staking type',
        }),
        extraRewardAPR: t.String({ example: '0.0203', description: 'APR of extra staking type' }),
        estExtraRewardAmt: t.String({
          example: '5.17181528',
          description: 'Rewards of extra staking type, distribute when order expires',
        }),
        nextPay: t.String({ example: '1.29295383', description: 'Next estimated rewards payment' }),
        nextPayDate: t.String({
          example: '1646697600000',
          description: 'Next rewards payment date',
        }),
        payPeriod: t.String({ example: '1', description: 'Payment cycle' }),
        redeemAmountEarly: t.String({
          example: '2802.24068892',
          description: 'Early redemption amount',
        }),
        rewardsEndDate: t.String({
          example: '1651449600000',
          description: 'Rewards accrual end date',
        }),
        deliverDate: t.String({ example: '1651536000000', description: 'Redemption arrival time' }),
        redeemPeriod: t.String({ example: '1', description: 'Redemption interval' }),
        redeemingAmt: t.String({ example: '232.2323', description: 'Amount under redemption' }),
        redeemTo: t.String({
          example: 'FLEXIBLE',
          description: 'Redeem to Flexible product or Spot wallet',
        }),
        partialAmtDeliverDate: t.String({
          example: '1651536000000',
          description: 'Arrival time of partial redemption amount of order',
        }),
        canRedeemEarly: t.Boolean({
          example: true,
          description: 'When it is true, early redemption can be operated',
        }),
        canFastRedemption: t.Boolean({
          example: true,
          description: 'When it is true, fast redemption can be operated',
        }),
        autoSubscribe: t.Boolean({
          example: true,
          description: 'When it is true, auto staking can be operated',
        }),
        type: t.String({ example: 'AUTO', description: 'Order type is auto subscribe or normal' }),
        status: t.String({ example: 'HOLDING' }),
        canReStake: t.Boolean({ example: true }),
      }),
    ),
    total: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
  }),
  getSapiV1SimpleEarnAccountQuery: t.Object({
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1SimpleEarnAccountResponse200: t.Object({
    totalAmountInBTC: t.String({ example: '0.01067982' }),
    totalAmountInUSDT: t.String({ example: '77.13289230' }),
    totalFlexibleAmountInBTC: t.String({ example: '0.00000000' }),
    totalFlexibleAmountInUSDT: t.String({ example: '0.00000000' }),
    totalLockedInBTC: t.String({ example: '0.01067982' }),
    totalLockedInUSDT: t.String({ example: '77.13289230' }),
  }),
  getSapiV1SimpleEarnFlexibleHistorySubscriptionRecordQuery: t.Object({
    productId: t.Optional(t.String()),
    purchaseId: t.Optional(t.String()),
    asset: t.Optional(t.String()),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1SimpleEarnFlexibleHistorySubscriptionRecordResponse200: t.Object({
    rows: t.Array(
      t.Object({
        amount: t.String({ example: '100.00000000' }),
        asset: t.String({ example: 'USDT' }),
        time: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1575018510000 }),
        purchaseId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 26055 }),
        productId: t.String({ example: 'USDT001' }),
        type: t.String({
          example: 'AUTO',
          description:
            'AUTO for auto subscribe, NORMAL for normal subscription, CONVERT for Locked to Flexible, LOAN for flexible loan collateral, AI for Auto Invest subscribe, TRANSFER for Locked Savings to Flexible',
        }),
        sourceAccount: t.String({ example: 'SPOT', description: 'SPOT, FUNDING, SPOTANDFUNDING' }),
        amtFromSpot: t.String({
          example: '30',
          description: 'Display if sourceAccount is SPOTANDFUNDING ',
        }),
        amtFromFunding: t.String({
          example: '70',
          description: 'Display if sourceAccount is SPOTANDFUNDING',
        }),
        status: t.String({ example: 'SUCCESS', description: 'PURCHASING/SUCCESS/FAILED' }),
      }),
    ),
    total: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
  }),
  getSapiV1SimpleEarnLockedHistorySubscriptionRecordQuery: t.Object({
    purchaseId: t.Optional(t.String()),
    asset: t.Optional(t.String()),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1SimpleEarnLockedHistorySubscriptionRecordResponse200: t.Object({
    rows: t.Array(
      t.Object({
        positionId: t.String({ example: '123123' }),
        purchaseId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 26055 }),
        projectId: t.String({ example: 'Axs*90' }),
        time: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1575018510000 }),
        asset: t.String({ example: 'BNB' }),
        amount: t.String({ example: '21312.23223' }),
        lockPeriod: t.String({ example: '30' }),
        type: t.String({
          example: 'AUTO',
          description:
            'NORMAL for normal subscription, AUTO for auto-subscription order, ACTIVITY for activity order, TRIAL for trial fund order, RESTAKE for restake order',
        }),
        sourceAccount: t.String({ example: 'SPOT', description: 'SPOT, FUNDING, SPOTANDFUNDING' }),
        amtFromSpot: t.String({
          example: '30',
          description: 'Display if sourceAccount is SPOTANDFUNDING ',
        }),
        amtFromFunding: t.String({
          example: '70',
          description: 'Display if sourceAccount is SPOTANDFUNDING',
        }),
        status: t.String({ example: 'SUCCESS', description: 'PURCHASING/SUCCESS/FAILED' }),
      }),
    ),
    total: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
  }),
  getSapiV1SimpleEarnFlexibleHistoryRedemptionRecordQuery: t.Object({
    productId: t.Optional(t.String()),
    redeemId: t.Optional(t.String()),
    asset: t.Optional(t.String()),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
  }),
  getSapiV1SimpleEarnFlexibleHistoryRedemptionRecordResponse200: t.Object({
    rows: t.Array(
      t.Object({
        amount: t.String({ example: '10.54000000' }),
        asset: t.String({ example: 'USDT' }),
        time: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1577257222000 }),
        projectId: t.String({ example: 'USDT001' }),
        redeemId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 40607 }),
        destAccount: t.String({ example: 'SPOT', description: 'SPOT, FUNDING' }),
        status: t.String({ example: 'PAID' }),
      }),
    ),
    total: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
  }),
  getSapiV1SimpleEarnLockedHistoryRedemptionRecordQuery: t.Object({
    positionId: t.Optional(t.String()),
    redeemId: t.Optional(t.String()),
    asset: t.Optional(t.String()),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1SimpleEarnLockedHistoryRedemptionRecordResponse200: t.Object({
    rows: t.Array(
      t.Object({
        positionId: t.String({ example: '123123' }),
        redeemId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 40607 }),
        time: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1575018510000 }),
        asset: t.String({ example: 'BNB' }),
        lockPeriod: t.String({ example: '30' }),
        amount: t.String({ example: '21312.23223' }),
        originalAmount: t.String({ example: '21312.23223' }),
        type: t.String({
          example: 'MATURE',
          description:
            'MATURE for redeem to Spot Wallet, NEW_TRANSFERRED for redeem to Flexible product, AHEAD for early redemption',
        }),
        deliverDate: t.String({ example: '1575018510000' }),
        lossAmount: t.String({
          example: '0.00001232',
          description: 'Loss of profit on early redemption',
        }),
        isComplete: t.Boolean({ example: 'true,' }),
        rewardAsset: t.String({ example: 'AXS' }),
        rewardAmt: t.String({ example: '5.17181528' }),
        extraRewardAsset: t.String({ example: 'BNB' }),
        estExtraRewardAmt: t.String({ example: '5.17181528' }),
        status: t.String({ example: 'PAID' }),
      }),
    ),
    total: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
  }),
  getSapiV1SimpleEarnFlexibleHistoryRewardsRecordQuery: t.Object({
    productId: t.Optional(t.String()),
    asset: t.Optional(t.String()),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    type: t.String(),
  }),
  getSapiV1SimpleEarnFlexibleHistoryRewardsRecordResponse200: t.Object({
    rows: t.Array(
      t.Object({
        asset: t.String({ example: 'BUSD' }),
        rewards: t.String({ example: '0.00006408' }),
        projectId: t.String({ example: 'USDT001' }),
        type: t.String({ example: 'BONUS' }),
        time: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1577257222000 }),
      }),
    ),
    total: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 2 }),
  }),
  getSapiV1SimpleEarnLockedHistoryRewardsRecordQuery: t.Object({
    positionId: t.Optional(t.String()),
    asset: t.Optional(t.String()),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1SimpleEarnLockedHistoryRewardsRecordResponse200: t.Object({
    rows: t.Array(
      t.Object({
        positionId: t.String({ example: '123123' }),
        time: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1577257222000 }),
        asset: t.String({ example: 'BNB' }),
        lockPeriod: t.String({ example: '30' }),
        amount: t.String({ example: '21312.23223' }),
      }),
    ),
    total: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
  }),
  postSapiV1SimpleEarnFlexibleSetAutoSubscribeQuery: t.Object({
    productId: t.String(),
    autoSubscribe: t.Boolean(),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1SimpleEarnFlexibleSetAutoSubscribeResponse200: t.Object({
    success: t.Boolean({ example: true }),
  }),
  postSapiV1SimpleEarnLockedSetAutoSubscribeQuery: t.Object({
    positionId: t.String(),
    autoSubscribe: t.Boolean(),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1SimpleEarnLockedSetAutoSubscribeResponse200: t.Object({
    success: t.Boolean({ example: true }),
  }),
  getSapiV1SimpleEarnFlexiblePersonalLeftQuotaQuery: t.Object({
    productId: t.String(),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1SimpleEarnFlexiblePersonalLeftQuotaResponse200: t.Object({
    leftPersonalQuota: t.String({ example: '1000' }),
  }),
  getSapiV1SimpleEarnLockedPersonalLeftQuotaQuery: t.Object({
    projectId: t.String(),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1SimpleEarnLockedPersonalLeftQuotaResponse200: t.Object({
    leftPersonalQuota: t.String({ example: '1000' }),
  }),
  getSapiV1SimpleEarnFlexibleSubscriptionPreviewQuery: t.Object({
    productId: t.String(),
    amount: t.Number({ format: 'double' }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1SimpleEarnFlexibleSubscriptionPreviewResponse200: t.Object({
    totalAmount: t.String({ example: '1232.32230982' }),
    rewardAsset: t.String({ example: 'BUSD' }),
    airDropAsset: t.String({ example: 'BETH' }),
    estDailyBonusRewards: t.String({ example: '0.22759183' }),
    estDailyRealTimeRewards: t.String({ example: '0.22759183' }),
    estDailyAirdropRewards: t.String({ example: '0.22759183' }),
  }),
  getSapiV1SimpleEarnLockedSubscriptionPreviewQuery: t.Object({
    projectId: t.String(),
    amount: t.Number({ format: 'double' }),
    autoSubscribe: t.Optional(t.Boolean()),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1SimpleEarnLockedSubscriptionPreviewResponse200: t.Array(
    t.Object({
      rewardAsset: t.String({ example: 'AXS' }),
      totalRewardAmt: t.String({ example: '5.17181528' }),
      extraRewardAsset: t.String({ example: 'BNB' }),
      estTotalExtraRewardAmt: t.String({ example: '5.17181528' }),
      nextPay: t.String({ example: '1.29295383' }),
      nextPayDate: t.String({ example: '1646697600000' }),
      valueDate: t.String({ example: '1646697600000' }),
      rewardsEndDate: t.String({ example: '1651449600000' }),
      deliverDate: t.String({ example: '1651536000000' }),
      nextSubscriptionDate: t.String({ example: '1651536000000' }),
    }),
  ),
  getSapiV1SimpleEarnLockedSetRedeemOptionQuery: t.Object({
    positionId: t.String(),
    redeemTo: t.Optional(t.UnionEnum(['SPOT', 'FLEXIBLE'], { default: undefined })),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1SimpleEarnLockedSetRedeemOptionResponse200: t.Object({
    success: t.Boolean({ example: true }),
  }),
  getSapiV1SimpleEarnFlexibleHistoryRateHistoryQuery: t.Object({
    productId: t.String(),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1SimpleEarnFlexibleHistoryRateHistoryResponse200: t.Object({
    rows: t.Array(
      t.Object({
        productId: t.String({ example: 'BUSD001' }),
        asset: t.String({ example: 'BUSD' }),
        annualPercentageRate: t.String({ example: '0.00006408' }),
        time: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1577233578000 }),
      }),
    ),
    total: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
  }),
  getSapiV1SimpleEarnFlexibleHistoryCollateralRecordQuery: t.Object({
    productId: t.Optional(t.String()),
    startTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    endTime: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    current: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    size: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 100 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1SimpleEarnFlexibleHistoryCollateralRecordResponse200: t.Object({
    rows: t.Array(
      t.Object({
        amount: t.String({ example: '100.00000000' }),
        productId: t.String({ example: 'BUSD001' }),
        asset: t.String({ example: 'USDT' }),
        createTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1575018510000,
        }),
        type: t.String({ example: 'REPAY' }),
        productName: t.String({ example: 'USDT' }),
        orderId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 26055 }),
      }),
    ),
    total: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
  }),
  getSapiV1DciProductListQuery: t.Object({
    optionType: t.UnionEnum(['CALL', 'PUT'], { default: undefined }),
    exercisedCoin: t.String(),
    investCoin: t.String(),
    pageSize: t.Optional(t.String()),
    pageIndex: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1DciProductListResponse200: t.Object({
    total: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
    list: t.Array(
      t.Object({
        id: t.String({ example: '741590' }),
        investCoin: t.String({ example: 'USDT' }),
        exercisedCoin: t.String({ example: 'BNB' }),
        strikePrice: t.String({ example: '380' }),
        duration: t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: 4,
        }),
        settleDate: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1709020800000,
        }),
        purchaseDecimal: t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: 8,
        }),
        purchaseEndTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1708934400000,
        }),
        canPurchase: t.Boolean({ example: true }),
        apr: t.String({ example: '0.6076' }),
        orderId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 8257205859 }),
        minAmount: t.String({ example: '0.1' }),
        maxAmount: t.String({ example: '25265.7' }),
        createTimestamp: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1708560084000,
        }),
        optionType: t.String({ example: 'PUT' }),
        isAutoCompoundEnable: t.Boolean({ example: true }),
        autoCompoundPlanList: t.Array(t.String(), { example: ['STANDARD', 'ADVANCE'] }),
      }),
    ),
  }),
  postSapiV1DciProductSubscribeQuery: t.Object({
    id: t.String(),
    orderId: t.String(),
    depositAmount: t.Number({ format: 'double' }),
    autoCompoundPlan: t.UnionEnum(['NONE', 'STANDARD', 'ADVANCE'], { default: undefined }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1DciProductSubscribeResponse200: t.Object({
    positionId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 10208824 }),
    investCoin: t.String({ example: 'BNB' }),
    exercisedCoin: t.String({ example: 'USDT' }),
    subscriptionAmount: t.String({ example: '0.002' }),
    duration: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 4 }),
    autoCompoundPlan: t.String({
      example: 'STANDARD',
      description: "STANDARD, ADVANCED, this field won't display when autocompound is set to None",
    }),
    strikePrice: t.String({ example: '380' }),
    settleDate: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1709020800000 }),
    purchaseStatus: t.String({ example: 'PURCHASE_SUCCESS' }),
    apr: t.String({ example: '0.7397' }),
    orderId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 8259117597 }),
    purchaseTime: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1708677583874 }),
    'optionType"': t.Optional(t.String({ example: 'CALL' })),
  }),
  getSapiV1DciProductPositionsQuery: t.Object({
    status: t.Optional(
      t.UnionEnum(
        [
          'PENDING',
          'PURCHASE_SUCCESS',
          'SETTLED',
          'PURCHASE_FAIL',
          'REFUNDING',
          'REFUND_SUCCESS',
          'SETTLING',
        ],
        { default: undefined },
      ),
    ),
    pageSize: t.Optional(t.String()),
    pageIndex: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1DciProductPositionsResponse200: t.Object({
    total: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 }),
    list: t.Array(
      t.Object({
        id: t.String({ example: '741590' }),
        investCoin: t.String({ example: 'USDT' }),
        exercisedCoin: t.String({ example: 'BNB' }),
        subscriptionAmount: t.String({ example: '0.5' }),
        strikePrice: t.String({ example: '380' }),
        duration: t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: 4,
        }),
        settleDate: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1709020800000,
        }),
        purchaseStatus: t.String({ example: 'PURCHASE_SUCCESS' }),
        apr: t.String({ example: '0.0365' }),
        orderId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 7973677530 }),
        purchaseEndTime: t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1708329600000,
        }),
        optionType: t.String({ example: 'PUT' }),
        autoCompoundPlan: t.String({ example: 'STANDARD' }),
      }),
    ),
  }),
  getSapiV1DciProductAccountsQuery: t.Object({
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  getSapiV1DciProductAccountsResponse200: t.Object({
    totalAmountInBTC: t.String({
      example: '0.01067982',
      description: 'Total BTC amounts in Dual Investment',
    }),
    totalAmountInUSDT: t.String({
      example: '77.13289230',
      description: 'Total USDT equivalents in BTC in Dual Investment',
    }),
  }),
  postSapiV1DciProductAuto_compoundEditStatusQuery: t.Object({
    positionId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    autoCompoundPlan: t.UnionEnum(['NONE', 'STANDARD', 'ADVANCE'], { default: undefined }),
    recvWindow: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 5000 }),
    ),
    timestamp: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    signature: t.String(),
  }),
  postSapiV1DciProductAuto_compoundEditStatusResponse200: t.Object({
    positionId: t.String({ example: 123456789 }),
    autoCompoundPlan: t.String({ example: 'ADVANCED', description: 'NONE, STANDARD, ADVANCED' }),
  }),
} as const

export type SapiModel = { [k in keyof typeof SapiModel]: UnwrapSchema<(typeof SapiModel)[k]> }
