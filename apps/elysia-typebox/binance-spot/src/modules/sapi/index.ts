import { Elysia } from 'elysia'
import {
  BnbBurnStatusSchema,
  CanceledMarginOrderDetailSchema,
  ErrorSchema,
  IsolatedMarginAccountInfoSchema,
  MarginOcoOrderSchema,
  MarginOrderSchema,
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
import { SapiModel } from './model'

export const sapi = new Elysia()
  .model({
    BnbBurnStatus: BnbBurnStatusSchema,
    CanceledMarginOrderDetail: CanceledMarginOrderDetailSchema,
    Error: ErrorSchema,
    IsolatedMarginAccountInfo: IsolatedMarginAccountInfoSchema,
    MarginOcoOrder: MarginOcoOrderSchema,
    MarginOrder: MarginOrderSchema,
    MarginOrderDetail: MarginOrderDetailSchema,
    MarginOrderResponseAck: MarginOrderResponseAckSchema,
    MarginOrderResponseFull: MarginOrderResponseFullSchema,
    MarginOrderResponseResult: MarginOrderResponseResultSchema,
    MarginTrade: MarginTradeSchema,
    RepaymentInfo: RepaymentInfoSchema,
    RepaymentInfo2: RepaymentInfo2Schema,
    SnapshotFutures: SnapshotFuturesSchema,
    SnapshotMargin: SnapshotMarginSchema,
    SnapshotSpot: SnapshotSpotSchema,
    SubAccountCOINFuturesDetails: SubAccountCOINFuturesDetailsSchema,
    SubAccountCOINFuturesPositionRisk: SubAccountCOINFuturesPositionRiskSchema,
    SubAccountCOINFuturesSummary: SubAccountCOINFuturesSummarySchema,
    SubAccountUSDTFuturesDetails: SubAccountUSDTFuturesDetailsSchema,
    SubAccountUSDTFuturesPositionRisk: SubAccountUSDTFuturesPositionRiskSchema,
    SubAccountUSDTFuturesSummary: SubAccountUSDTFuturesSummarySchema,
  })
  .get('/sapi/v1/margin/borrow-repay', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MarginBorrowRepayQuery,
    response: { 200: SapiModel.getSapiV1MarginBorrowRepayResponse200, 400: 'Error' },
    detail: {
      tags: ['Margin'],
      summary: 'Query borrow/repay records in Margin account(USER_DATA)',
      description:
        'Query borrow/repay records in Margin account\n\n- txId or startTime must be sent. txId takes precedence. Response in descending order\n- If an asset is sent, data within 30 days before endTime; If an asset is not sent, data within 7 days before endTime\n- If neither startTime nor endTime is sent, the recent 7-day data will be returned.\n- startTime set as endTime - 7 days by default, endTime set as current time by default\n\nWeight(IP): 10',
      operationId: 'getSapiV1MarginBorrowRepay',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/margin/borrow-repay', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1MarginBorrowRepayQuery,
    response: { 200: SapiModel.postSapiV1MarginBorrowRepayResponse200, 400: 'Error' },
    detail: {
      tags: ['Margin'],
      summary: 'Margin account borrow/repay(MARGIN)',
      description: 'Margin account borrow/repay(MARGIN)\n\nWeight(UID): 3000',
      operationId: 'postSapiV1MarginBorrowRepay',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/margin/transfer', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MarginTransferQuery,
    response: { 200: SapiModel.getSapiV1MarginTransferResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Margin'],
      summary: 'Get Cross Margin Transfer History (USER_DATA)',
      description:
        '- Response in descending order\n- Returns data for last 7 days by default\n- Set `archived` to `true` to query data from 6 months ago\n\nWeight(IP): 1',
      operationId: 'getSapiV1MarginTransfer',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/margin/allAssets', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MarginAllAssetsQuery,
    response: { 200: SapiModel.getSapiV1MarginAllAssetsResponse200, 400: 'Error' },
    detail: {
      tags: ['Margin'],
      summary: 'Get All Margin Assets (MARKET_DATA)',
      description: 'Weight(IP): 1',
      operationId: 'getSapiV1MarginAllAssets',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/margin/allPairs', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MarginAllPairsQuery,
    response: { 200: SapiModel.getSapiV1MarginAllPairsResponse200, 400: 'Error' },
    detail: {
      tags: ['Margin'],
      summary: 'Get All Cross Margin Pairs (MARKET_DATA)',
      description: 'Weight(IP): 1',
      operationId: 'getSapiV1MarginAllPairs',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/margin/priceIndex', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MarginPriceIndexQuery,
    response: { 200: SapiModel.getSapiV1MarginPriceIndexResponse200, 400: 'Error' },
    detail: {
      tags: ['Margin'],
      summary: 'Query Margin PriceIndex (MARKET_DATA)',
      description: 'Weight(IP): 10',
      operationId: 'getSapiV1MarginPriceIndex',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/margin/order', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MarginOrderQuery,
    response: { 200: 'MarginOrderDetail', 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Margin'],
      summary: "Query Margin Account's Order (USER_DATA)",
      description:
        '- Either `orderId` or `origClientOrderId` must be sent.\n- For some historical orders `cummulativeQuoteQty` will be < 0, meaning the data is not available at this time.\n\nWeight(IP): 10',
      operationId: 'getSapiV1MarginOrder',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/margin/order', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1MarginOrderQuery,
    response: { 200: SapiModel.postSapiV1MarginOrderResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Margin'],
      summary: 'Margin Account New Order (TRADE)',
      description: 'Post a new order for margin account.\n\nWeight(UID): 6',
      operationId: 'postSapiV1MarginOrder',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/sapi/v1/margin/order', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.deleteSapiV1MarginOrderQuery,
    response: { 200: 'MarginOrder', 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Margin'],
      summary: 'Margin Account Cancel Order (TRADE)',
      description:
        'Cancel an active order for margin account.\n\nEither `orderId` or `origClientOrderId` must be sent.\n\nWeight(IP): 10',
      operationId: 'deleteSapiV1MarginOrder',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/margin/interestHistory', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MarginInterestHistoryQuery,
    response: {
      200: SapiModel.getSapiV1MarginInterestHistoryResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Margin'],
      summary: 'Get Interest History (USER_DATA)',
      description:
        '- Response in descending order\n- If `isolatedSymbol` is not sent, crossed margin data will be returned\n- Set `archived` to `true` to query data from 6 months ago\n- `type` in response has 4 enums:\n  - `PERIODIC` interest charged per hour\n  - `ON_BORROW` first interest charged on borrow\n  - `PERIODIC_CONVERTED` interest charged per hour converted into BNB\n  - `ON_BORROW_CONVERTED` first interest charged on borrow converted into BNB\n\nWeight(IP): 1',
      operationId: 'getSapiV1MarginInterestHistory',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/margin/forceLiquidationRec', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MarginForceLiquidationRecQuery,
    response: {
      200: SapiModel.getSapiV1MarginForceLiquidationRecResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Margin'],
      summary: 'Get Force Liquidation Record (USER_DATA)',
      description: '- Response in descending order\n\nWeight(IP): 1',
      operationId: 'getSapiV1MarginForceLiquidationRec',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/margin/account', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MarginAccountQuery,
    response: { 200: SapiModel.getSapiV1MarginAccountResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Margin'],
      summary: 'Query Cross Margin Account Details (USER_DATA)',
      description: 'Weight(IP): 10',
      operationId: 'getSapiV1MarginAccount',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/margin/openOrders', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MarginOpenOrdersQuery,
    response: { 200: SapiModel.getSapiV1MarginOpenOrdersResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Margin'],
      summary: "Query Margin Account's Open Orders (USER_DATA)",
      description:
        '- If the `symbol` is not sent, orders for all symbols will be returned in an array.\n- When all symbols are returned, the number of requests counted against the rate limiter is equal to the number of symbols currently trading on the exchange\n- If isIsolated ="TRUE", symbol must be sent.\n\nWeight(IP): 10',
      operationId: 'getSapiV1MarginOpenOrders',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/sapi/v1/margin/openOrders', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.deleteSapiV1MarginOpenOrdersQuery,
    response: {
      200: SapiModel.deleteSapiV1MarginOpenOrdersResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Margin'],
      summary: 'Margin Account Cancel all Open Orders on a Symbol (TRADE)',
      description:
        '- Cancels all active orders on a symbol for margin account.\n- This includes OCO orders.\n\nWeight(IP): 1\n',
      operationId: 'deleteSapiV1MarginOpenOrders',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/margin/allOrders', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MarginAllOrdersQuery,
    response: { 200: SapiModel.getSapiV1MarginAllOrdersResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Margin'],
      summary: "Query Margin Account's All Orders (USER_DATA)",
      description:
        '- If `orderId` is set, it will get orders >= that orderId. Otherwise most recent orders are returned.\n- For some historical orders `cummulativeQuoteQty` will be < 0, meaning the data is not available at this time.\n\nWeight(IP): 200\n\nRequest Limit: 60 times/min per IP',
      operationId: 'getSapiV1MarginAllOrders',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/margin/order/oco', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1MarginOrderOcoQuery,
    response: { 200: SapiModel.postSapiV1MarginOrderOcoResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Margin'],
      summary: 'Margin Account New OCO (TRADE)',
      description:
        'Send in a new OCO for a margin account\n\n- Price Restrictions:\n  - SELL: Limit Price > Last Price > Stop Price\n  - BUY: Limit Price < Last Price < Stop Price\n- Quantity Restrictions:\n  - Both legs must have the same quantity\n  - ICEBERG quantities however do not have to be the same.\n- Order Rate Limit\n  - OCO counts as 2 orders against the order rate limit.\n\nWeight(UID): 6',
      operationId: 'postSapiV1MarginOrderOco',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/margin/orderList', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MarginOrderListQuery,
    response: { 200: SapiModel.getSapiV1MarginOrderListResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Margin'],
      summary: "Query Margin Account's OCO (USER_DATA)",
      description:
        'Retrieves a specific OCO based on provided optional parameters\n\n- Either `orderListId` or `origClientOrderId` must be provided\n\nWeight(IP): 10',
      operationId: 'getSapiV1MarginOrderList',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/sapi/v1/margin/orderList', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.deleteSapiV1MarginOrderListQuery,
    response: { 200: 'MarginOcoOrder', 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Margin'],
      summary: 'Margin Account Cancel OCO (TRADE)',
      description:
        'Cancel an entire Order List for a margin account\n\n- Canceling an individual leg will cancel the entire OCO\n- Either `orderListId` or `listClientOrderId` must be provided\n\nWeight(UID): 1',
      operationId: 'deleteSapiV1MarginOrderList',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/margin/allOrderList', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MarginAllOrderListQuery,
    response: { 200: SapiModel.getSapiV1MarginAllOrderListResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Margin'],
      summary: "Query Margin Account's all OCO (USER_DATA)",
      description:
        'Retrieves all OCO for a specific margin account based on provided optional parameters\n\nWeight(IP): 200',
      operationId: 'getSapiV1MarginAllOrderList',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/margin/openOrderList', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MarginOpenOrderListQuery,
    response: {
      200: SapiModel.getSapiV1MarginOpenOrderListResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Margin'],
      summary: "Query Margin Account's Open OCO (USER_DATA)",
      description: 'Weight(IP): 10',
      operationId: 'getSapiV1MarginOpenOrderList',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/margin/myTrades', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MarginMyTradesQuery,
    response: { 200: SapiModel.getSapiV1MarginMyTradesResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Margin'],
      summary: "Query Margin Account's Trade List (USER_DATA)",
      description:
        '- If `fromId` is set, it will get orders >= that `fromId`. Otherwise most recent trades are returned.\n\nWeight(IP): 10',
      operationId: 'getSapiV1MarginMyTrades',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/margin/maxBorrowable', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MarginMaxBorrowableQuery,
    response: {
      200: SapiModel.getSapiV1MarginMaxBorrowableResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Margin'],
      summary: 'Query Max Borrow (USER_DATA)',
      description:
        '- If `isolatedSymbol` is not sent, crossed margin data will be sent.\n- `borrowLimit` is also available from https://www.binance.com/en/margin-fee\n\nWeight(IP): 50',
      operationId: 'getSapiV1MarginMaxBorrowable',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/margin/maxTransferable', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MarginMaxTransferableQuery,
    response: {
      200: SapiModel.getSapiV1MarginMaxTransferableResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Margin'],
      summary: 'Query Max Transfer-Out Amount (USER_DATA)',
      description:
        '- If `isolatedSymbol` is not sent, crossed margin data will be sent.\n\nWeight(IP): 50',
      operationId: 'getSapiV1MarginMaxTransferable',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/margin/tradeCoeff', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MarginTradeCoeffQuery,
    response: { 200: SapiModel.getSapiV1MarginTradeCoeffResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Margin'],
      summary: 'Get Summary of Margin account (USER_DATA)',
      description: 'Get personal margin level information\n\nWeight(IP): 10',
      operationId: 'getSapiV1MarginTradeCoeff',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/margin/isolated/account', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MarginIsolatedAccountQuery,
    response: { 200: 'IsolatedMarginAccountInfo', 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Margin'],
      summary: 'Query Isolated Margin Account Info (USER_DATA)',
      description:
        '- If "symbols" is not sent, all isolated assets will be returned.\n- If "symbols" is sent, only the isolated assets of the sent symbols will be returned.\n\nWeight(IP): 10',
      operationId: 'getSapiV1MarginIsolatedAccount',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/margin/isolated/account', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1MarginIsolatedAccountQuery,
    response: {
      200: SapiModel.postSapiV1MarginIsolatedAccountResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Margin'],
      summary: 'Enable Isolated Margin Account (TRADE)',
      description: 'Enable isolated margin account for a specific symbol.\n\nWeight(UID): 300',
      operationId: 'postSapiV1MarginIsolatedAccount',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/sapi/v1/margin/isolated/account', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.deleteSapiV1MarginIsolatedAccountQuery,
    response: {
      200: SapiModel.deleteSapiV1MarginIsolatedAccountResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Margin'],
      summary: 'Disable Isolated Margin Account (TRADE)',
      description:
        'Disable isolated margin account for a specific symbol. Each trading pair can only be deactivated once every 24 hours .\n\nWeight(UID): 300',
      operationId: 'deleteSapiV1MarginIsolatedAccount',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/margin/isolated/accountLimit', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MarginIsolatedAccountLimitQuery,
    response: {
      200: SapiModel.getSapiV1MarginIsolatedAccountLimitResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Margin'],
      summary: 'Query Enabled Isolated Margin Account Limit (USER_DATA)',
      description: 'Query enabled isolated margin account limit.\n\nWeight(IP): 1',
      operationId: 'getSapiV1MarginIsolatedAccountLimit',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/margin/isolated/allPairs', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MarginIsolatedAllPairsQuery,
    response: {
      200: SapiModel.getSapiV1MarginIsolatedAllPairsResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Margin'],
      summary: 'Get All Isolated Margin Symbol(USER_DATA)',
      description: 'Weight(IP): 10',
      operationId: 'getSapiV1MarginIsolatedAllPairs',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/bnbBurn', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1BnbBurnQuery,
    response: { 200: 'BnbBurnStatus', 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Margin'],
      summary: 'Get BNB Burn Status(USER_DATA)',
      description: 'Weight(IP): 1',
      operationId: 'getSapiV1BnbBurn',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/bnbBurn', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1BnbBurnQuery,
    response: { 200: 'BnbBurnStatus', 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Margin'],
      summary: 'Toggle BNB Burn On Spot Trade And Margin Interest (USER_DATA)',
      description:
        '- "spotBNBBurn" and "interestBNBBurn" should be sent at least one.\n\nWeight(IP): 1',
      operationId: 'postSapiV1BnbBurn',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/margin/interestRateHistory', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MarginInterestRateHistoryQuery,
    response: {
      200: SapiModel.getSapiV1MarginInterestRateHistoryResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Margin'],
      summary: 'Margin Interest Rate History (USER_DATA)',
      description: 'The max interval between startTime and endTime is 30 days.\n\nWeight(IP): 1',
      operationId: 'getSapiV1MarginInterestRateHistory',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/margin/crossMarginData', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MarginCrossMarginDataQuery,
    response: {
      200: SapiModel.getSapiV1MarginCrossMarginDataResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Margin'],
      summary: 'Query Cross Margin Fee Data (USER_DATA)',
      description:
        "Get cross margin fee data collection with any vip level or user's current specific data as https://www.binance.com/en/margin-fee\n\nWeight(IP): 1 when coin is specified; 5 when the coin parameter is omitted",
      operationId: 'getSapiV1MarginCrossMarginData',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/margin/isolatedMarginData', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MarginIsolatedMarginDataQuery,
    response: {
      200: SapiModel.getSapiV1MarginIsolatedMarginDataResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Margin'],
      summary: 'Query Isolated Margin Fee Data (USER_DATA)',
      description:
        "Get isolated margin fee data collection with any vip level or user's current specific data as https://www.binance.com/en/margin-fee\n\nWeight(IP): 1 when a single is specified; 10 when the symbol parameter is omitted",
      operationId: 'getSapiV1MarginIsolatedMarginData',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/margin/isolatedMarginTier', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MarginIsolatedMarginTierQuery,
    response: {
      200: SapiModel.getSapiV1MarginIsolatedMarginTierResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Margin'],
      summary: 'Query Isolated Margin Tier Data (USER_DATA)',
      description:
        'Get isolated margin tier data collection with any tier as https://www.binance.com/en/margin-data\n\nWeight(IP): 1',
      operationId: 'getSapiV1MarginIsolatedMarginTier',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/margin/rateLimit/order', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MarginRateLimitOrderQuery,
    response: {
      200: SapiModel.getSapiV1MarginRateLimitOrderResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Margin'],
      summary: 'Query Current Margin Order Count Usage (TRADE)',
      description:
        "Displays the user's current margin order count usage for all intervals.\n\nWeight(IP): 20",
      operationId: 'getSapiV1MarginRateLimitOrder',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/margin/crossMarginCollateralRatio', () => { throw new Error('Not implemented') }, {
    response: { 200: SapiModel.getSapiV1MarginCrossMarginCollateralRatioResponse200, 400: 'Error' },
    detail: {
      tags: ['Margin'],
      summary: 'Cross margin collateral ratio (MARKET_DATA)',
      description: '\nWeight(IP): 100',
      operationId: 'getSapiV1MarginCrossMarginCollateralRatio',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/margin/exchange-small-liability', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MarginExchangeSmallLiabilityQuery,
    response: {
      200: SapiModel.getSapiV1MarginExchangeSmallLiabilityResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Margin'],
      summary: 'Get Small Liability Exchange Coin List (USER_DATA)',
      description: 'Query the coins which can be small liability exchange\n\nWeight(UID): 100',
      operationId: 'getSapiV1MarginExchangeSmallLiability',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/margin/exchange-small-liability-history', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MarginExchangeSmallLiabilityHistoryQuery,
    response: {
      200: SapiModel.getSapiV1MarginExchangeSmallLiabilityHistoryResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Margin'],
      summary: 'Get Small Liability Exchange History (USER_DATA)',
      description: 'Get Small liability Exchange History\n\nWeight(UID): 100',
      operationId: 'getSapiV1MarginExchangeSmallLiabilityHistory',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/margin/next-hourly-interest-rate', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MarginNextHourlyInterestRateQuery,
    response: {
      200: SapiModel.getSapiV1MarginNextHourlyInterestRateResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Margin'],
      summary: 'Get a future hourly interest rate (USER_DATA)',
      description: 'Get user the next hourly estimate interest\n\nWeight(UID): 100',
      operationId: 'getSapiV1MarginNextHourlyInterestRate',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/margin/capital-flow', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MarginCapitalFlowQuery,
    response: { 200: SapiModel.getSapiV1MarginCapitalFlowResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Margin'],
      summary: 'Get cross or isolated margin capital flow(USER_DATA)',
      description: 'Get cross or isolated margin capital flow\n\nWeight(IP): 100',
      operationId: 'getSapiV1MarginCapitalFlow',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/margin/delist-schedule', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MarginDelistScheduleQuery,
    response: {
      200: SapiModel.getSapiV1MarginDelistScheduleResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Margin'],
      summary:
        'Get tokens or symbols delist schedule for cross margin and isolated margin (MARKET_DATA)',
      description:
        'Get tokens or symbols delist schedule for cross margin and isolated margin\n\nWeight(IP): 100',
      operationId: 'getSapiV1MarginDelistSchedule',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/margin/available-inventory', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MarginAvailableInventoryQuery,
    response: {
      200: SapiModel.getSapiV1MarginAvailableInventoryResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Margin'],
      summary: 'Query Margin Available Inventory (USER_DATA)',
      description: 'Margin available Inventory query\n\nWeight(UID): 50',
      operationId: 'getSapiV1MarginAvailableInventory',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/margin/manual-liquidation', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1MarginManualLiquidationQuery,
    response: {
      200: SapiModel.postSapiV1MarginManualLiquidationResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Margin'],
      summary: 'Margin manual liquidation(MARGIN)',
      description: 'Margin manual liquidation\n\nWeight(UID): 3000',
      operationId: 'postSapiV1MarginManualLiquidation',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/margin/order/oto', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1MarginOrderOtoQuery,
    response: { 200: SapiModel.postSapiV1MarginOrderOtoResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Margin'],
      summary: 'Margin Account New OTO (TRADE)',
      description:
        'Post a new `OTO` order for margin account:\n- An `OTO` (One-Triggers-the-Other) is an order list comprised of 2 orders\n- The first order is called the working order and must be `LIMIT` or `LIMIT_MAKER`. Initially, only the working order goes on the order book.\n- The second order is called the pending order. It can be any order type except for `MARKET` orders using parameter `quoteOrderQty`. The pending order is only placed on the order book when the working order gets fully filled.\n- If either the working order or the pending order is cancelled individually, the other order in the order list will also be canceled or expired.\n- When the order list is placed, if the working order gets immediately fully filled, the placement response will show the working order as `FILLED` but the pending order will still appear as `PENDING_NEW`. You need to query the status of the pending order again to see its updated status.\n- OTOs add 2 orders to the unfilled order count, `EXCHANGE_MAX_NUM_ORDERS` filter and `MAX_NUM_ORDERS` filter.\n\nWeight(UID): 6',
      operationId: 'postSapiV1MarginOrderOto',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/margin/order/otoco', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1MarginOrderOtocoQuery,
    response: { 200: SapiModel.postSapiV1MarginOrderOtocoResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Margin'],
      summary: 'Margin Account New OTOCO (TRADE)',
      description:
        'Post a new `OTOCO` order for margin account:\n- An `OTOCO` (One-Triggers-the-Other-Cancel-the-Other) is an order list comprised of 3 orders\n- The first order is called the working order and must be `LIMIT` or `LIMIT_MAKER`. Initially, only the working order goes on the order book.\n  - The behavior of the working order is the same as the `OTO`.\n- `OTOCO` has 2 pending orders (pending above and pending below), forming an `OCO` pair. The pending orders are only placed on the order book when the working order gets fully filled.\n  - The rules of the pending above and pending below follow the same rules as the Order List `OCO`.\n- OTOCOs add 3 orders to the unfilled order count, `EXCHANGE_MAX_NUM_ORDERS` filter and `MAX_NUM_ORDERS` filter.\n\nWeight(UID): 6',
      operationId: 'postSapiV1MarginOrderOtoco',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/margin/max-leverage', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1MarginMaxLeverageQuery,
    response: { 200: SapiModel.postSapiV1MarginMaxLeverageResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Margin'],
      summary: 'Adjust cross margin max leverage (USER_DATA)',
      description: 'Adjust cross margin max leverage\n\nWeight(UID): 3000',
      operationId: 'postSapiV1MarginMaxLeverage',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/margin/leverageBracket', () => { throw new Error('Not implemented') }, {
    response: { 200: SapiModel.getSapiV1MarginLeverageBracketResponse200, 400: 'Error' },
    detail: {
      tags: ['Margin'],
      summary: 'Query Liability Coin Leverage Bracket in Cross Margin Pro Mode (MARKET_DATA)',
      description: 'Liability Coin Leverage Bracket in Cross Margin Pro Mode\n\nWeight(IP): 1',
      operationId: 'getSapiV1MarginLeverageBracket',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/system/status', () => { throw new Error('Not implemented') }, {
    response: { 200: SapiModel.getSapiV1SystemStatusResponse200 },
    detail: {
      tags: ['Wallet'],
      summary: 'System Status (System)',
      description: 'Fetch system status.\n\nWeight(IP): 1',
      operationId: 'getSapiV1SystemStatus',
    },
  })
  .get('/sapi/v1/capital/config/getall', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1CapitalConfigGetallQuery,
    response: {
      200: SapiModel.getSapiV1CapitalConfigGetallResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Wallet'],
      summary: "All Coins' Information (USER_DATA)",
      description:
        'Get information of coins (available for deposit and withdraw) for user.\n\nWeight(IP): 10',
      operationId: 'getSapiV1CapitalConfigGetall',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/accountSnapshot', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1AccountSnapshotQuery,
    response: { 200: SapiModel.getSapiV1AccountSnapshotResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Wallet'],
      summary: 'Daily Account Snapshot (USER_DATA)',
      description:
        '- The query time period must be less than 30 days\n- Support query within the last one month only\n- If startTimeand endTime not sent, return records of the last 7 days by default\n\nWeight(IP): 2400',
      operationId: 'getSapiV1AccountSnapshot',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/account/disableFastWithdrawSwitch', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1AccountDisableFastWithdrawSwitchQuery,
    response: {
      200: SapiModel.postSapiV1AccountDisableFastWithdrawSwitchResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Wallet'],
      summary: 'Disable Fast Withdraw Switch (USER_DATA)',
      description:
        '- This request will disable fastwithdraw switch under your account.\n- You need to enable "trade" option for the api key which requests this endpoint.\n\nWeight(IP): 1',
      operationId: 'postSapiV1AccountDisableFastWithdrawSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/account/enableFastWithdrawSwitch', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1AccountEnableFastWithdrawSwitchQuery,
    response: {
      200: SapiModel.postSapiV1AccountEnableFastWithdrawSwitchResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Wallet'],
      summary: 'Enable Fast Withdraw Switch (USER_DATA)',
      description:
        '- This request will enable fastwithdraw switch under your account. You need to enable "trade" option for the api key which requests this endpoint.\n- When Fast Withdraw Switch is on, transferring funds to a Binance account will be done instantly. There is no on-chain transaction, no transaction ID and no withdrawal fee.\n\nWeight(IP): 1',
      operationId: 'postSapiV1AccountEnableFastWithdrawSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/capital/withdraw/apply', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1CapitalWithdrawApplyQuery,
    response: {
      200: SapiModel.postSapiV1CapitalWithdrawApplyResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Wallet'],
      summary: 'Withdraw (USER_DATA)',
      description:
        'Submit a withdraw request.\n\n- If `network` not send, return with default network of the coin.\n- You can get `network` and `isDefault` in `networkList` of a coin in the response of `Get /sapi/v1/capital/config/getall (HMAC SHA256)`.\n\nWeight(IP): 1',
      operationId: 'postSapiV1CapitalWithdrawApply',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/capital/deposit/hisrec', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1CapitalDepositHisrecQuery,
    response: {
      200: SapiModel.getSapiV1CapitalDepositHisrecResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Wallet'],
      summary: 'Deposit History(supporting network) (USER_DATA)',
      description:
        'Fetch deposit history.\n\n- Please notice the default `startTime` and `endTime` to make sure that time interval is within 0-90 days.\n- If both `startTime` and `endTime` are sent, time between `startTime` and `endTime` must be less than 90 days.\n\nWeight(IP): 1',
      operationId: 'getSapiV1CapitalDepositHisrec',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/capital/withdraw/history', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1CapitalWithdrawHistoryQuery,
    response: {
      200: SapiModel.getSapiV1CapitalWithdrawHistoryResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Wallet'],
      summary: 'Withdraw History (supporting network) (USER_DATA)',
      description:
        "Fetch withdraw history.\n\nThis endpoint specifically uses per second UID rate limit, user's total second level IP rate limit is 180000/second. Response from the endpoint contains header key X-SAPI-USED-UID-WEIGHT-1S, which defines weight used by the current IP.\n\n- `network` may not be in the response for old withdraw.\n- Please notice the default `startTime` and `endTime` to make sure that time interval is within 0-90 days.\n- If both `startTime` and `endTime` are sent, time between `startTime` and `endTime` must be less than 90 days\n- If withdrawOrderId is sent, time between startTime and endTime must be less than 7 days.\n- If withdrawOrderId is sent, startTime and endTime are not sent, will return last 7 days records by default.\n\nWeight(UID): 18000\nRequest Limit: 10 requests per second",
      operationId: 'getSapiV1CapitalWithdrawHistory',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/capital/deposit/address', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1CapitalDepositAddressQuery,
    response: {
      200: SapiModel.getSapiV1CapitalDepositAddressResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Wallet'],
      summary: 'Deposit Address (supporting network) (USER_DATA)',
      description:
        'Fetch deposit address with network.\n\n- If network is not send, return with default network of the coin.\n- You can get network and isDefault in networkList in the response of Get /sapi/v1/capital/config/getall (HMAC SHA256).\n\nWeight(IP): 10',
      operationId: 'getSapiV1CapitalDepositAddress',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/account/status', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1AccountStatusQuery,
    response: { 200: SapiModel.getSapiV1AccountStatusResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Wallet'],
      summary: 'Account Status (USER_DATA)',
      description: 'Fetch account status detail.\n\nWeight(IP): 1',
      operationId: 'getSapiV1AccountStatus',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/account/apiTradingStatus', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1AccountApiTradingStatusQuery,
    response: {
      200: SapiModel.getSapiV1AccountApiTradingStatusResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Wallet'],
      summary: 'Account API Trading Status (USER_DATA)',
      description: 'Fetch account API trading status with details.\n\nWeight(IP): 1',
      operationId: 'getSapiV1AccountApiTradingStatus',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/asset/dribblet', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1AssetDribbletQuery,
    response: { 200: SapiModel.getSapiV1AssetDribbletResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Wallet'],
      summary: 'DustLog(USER_DATA)',
      description: 'Weight(IP): 1',
      operationId: 'getSapiV1AssetDribblet',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/asset/dust-btc', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1AssetDustBtcQuery,
    response: { 200: SapiModel.postSapiV1AssetDustBtcResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Wallet'],
      summary: 'Get Assets That Can Be Converted Into BNB (USER_DATA)',
      description: 'Weight(IP): 1',
      operationId: 'postSapiV1AssetDustBtc',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/asset/dust', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1AssetDustQuery,
    response: { 200: SapiModel.postSapiV1AssetDustResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Wallet'],
      summary: 'Dust Transfer (USER_DATA)',
      description: 'Convert dust assets to BNB.\n\nWeight(UID): 10',
      operationId: 'postSapiV1AssetDust',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/asset/assetDividend', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1AssetAssetDividendQuery,
    response: { 200: SapiModel.getSapiV1AssetAssetDividendResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Wallet'],
      summary: 'Asset Dividend Record (USER_DATA)',
      description: 'Query asset Dividend Record\n\nWeight(IP): 10',
      operationId: 'getSapiV1AssetAssetDividend',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/asset/assetDetail', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1AssetAssetDetailQuery,
    response: { 200: SapiModel.getSapiV1AssetAssetDetailResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Wallet'],
      summary: 'Asset Detail (USER_DATA)',
      description:
        'Fetch details of assets supported on Binance.\n\n- Please get network and other deposit or withdraw details from `GET /sapi/v1/capital/config/getall`.\n\nWeight(IP): 1',
      operationId: 'getSapiV1AssetAssetDetail',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/asset/tradeFee', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1AssetTradeFeeQuery,
    response: { 200: SapiModel.getSapiV1AssetTradeFeeResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Wallet'],
      summary: 'Trade Fee (USER_DATA)',
      description: 'Fetch trade fee\n\nWeight(IP): 1',
      operationId: 'getSapiV1AssetTradeFee',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/asset/transfer', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1AssetTransferQuery,
    response: { 200: SapiModel.getSapiV1AssetTransferResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Wallet'],
      summary: 'Query User Universal Transfer History (USER_DATA)',
      description:
        '- `fromSymbol` must be sent when type are ISOLATEDMARGIN_MARGIN and ISOLATEDMARGIN_ISOLATEDMARGIN\n- `toSymbol` must be sent when type are MARGIN_ISOLATEDMARGIN and ISOLATEDMARGIN_ISOLATEDMARGIN\n- Support query within the last 6 months only\n- If `startTime` and `endTime` not sent, return records of the last 7 days by default\n\nWeight(IP): 1',
      operationId: 'getSapiV1AssetTransfer',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/asset/transfer', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1AssetTransferQuery,
    response: { 200: SapiModel.postSapiV1AssetTransferResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Wallet'],
      summary: 'User Universal Transfer (USER_DATA)',
      description:
        'You need to enable `Permits Universal Transfer` option for the api key which requests this endpoint.\n\n- `fromSymbol` must be sent when type are ISOLATEDMARGIN_MARGIN and ISOLATEDMARGIN_ISOLATEDMARGIN\n- `toSymbol` must be sent when type are MARGIN_ISOLATEDMARGIN and ISOLATEDMARGIN_ISOLATEDMARGIN\n\nENUM of transfer types:\n  - MAIN_UMFUTURE Spot account transfer to USDⓈ-M Futures account\n  - MAIN_CMFUTURE Spot account transfer to COIN-M Futures account\n  - MAIN_MARGIN Spot account transfer to Margin(cross)account\n  - UMFUTURE_MAIN USDⓈ-M Futures account transfer to Spot account\n  - UMFUTURE_MARGIN USDⓈ-M Futures account transfer to Margin(cross)account\n  - CMFUTURE_MAIN COIN-M Futures account transfer to Spot account\n  - CMFUTURE_MARGIN COIN-M Futures account transfer to Margin(cross) account\n  - MARGIN_MAIN Margin(cross)account transfer to Spot account\n  - MARGIN_UMFUTURE Margin(cross)account transfer to USDⓈ-M Futures\n  - MARGIN_CMFUTURE Margin(cross)account transfer to COIN-M Futures\n  - ISOLATEDMARGIN_MARGIN Isolated margin account transfer to Margin(cross) account\n  - MARGIN_ISOLATEDMARGIN Margin(cross) account transfer to Isolated margin account\n  - ISOLATEDMARGIN_ISOLATEDMARGIN Isolated margin account transfer to Isolated margin account\n  - MAIN_FUNDING Spot account transfer to Funding account\n  - FUNDING_MAIN Funding account transfer to Spot account\n  - FUNDING_UMFUTURE Funding account transfer to UMFUTURE account\n  - UMFUTURE_FUNDING UMFUTURE account transfer to Funding account\n  - MARGIN_FUNDING MARGIN account transfer to Funding account\n  - FUNDING_MARGIN Funding account transfer to Margin account\n  - FUNDING_CMFUTURE Funding account transfer to CMFUTURE account\n  - CMFUTURE_FUNDING CMFUTURE account transfer to Funding account\n  - MAIN_OPTION Spot account transfer to Options account\n  - OPTION_MAIN Options account transfer to Spot account\n  - UMFUTURE_OPTION USDⓈ-M Futures account transfer to Options account\n  - OPTION_UMFUTURE Options account transfer to USDⓈ-M Futures account\n  - MARGIN_OPTION Margin(cross)account transfer to Options account\n  - OPTION_MARGIN Options account transfer to Margin(cross)account\n  - FUNDING_OPTION Funding account transfer to Options account\n  - OPTION_FUNDING Options account transfer to Funding account\n  - MAIN_PORTFOLIO_MARGIN Spot account transfer to Portfolio Margin account\n  - PORTFOLIO_MARGIN_MAIN Portfolio Margin account transfer to Spot account\n  - MAIN_ISOLATED_MARGIN Spot account transfer to Isolated margin account\n  - ISOLATED_MARGIN_MAIN Isolated margin account transfer to Spot account\n\nWeight(IP): 1',
      operationId: 'postSapiV1AssetTransfer',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/asset/get-funding-asset', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1AssetGetFundingAssetQuery,
    response: {
      200: SapiModel.postSapiV1AssetGetFundingAssetResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Wallet'],
      summary: 'Funding Wallet (USER_DATA)',
      description:
        '- Currently supports querying the following business assets：Binance Pay, Binance Card, Binance Gift Card, Stock Token\n\nWeight(IP): 1',
      operationId: 'postSapiV1AssetGetFundingAsset',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v3/asset/getUserAsset', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV3AssetGetUserAssetQuery,
    response: { 200: SapiModel.postSapiV3AssetGetUserAssetResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Wallet'],
      summary: 'User Asset (USER_DATA)',
      description: 'Get user assets, just for positive data.\n\nWeight(IP): 5',
      operationId: 'postSapiV3AssetGetUserAsset',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/asset/convert-transfer', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1AssetConvertTransferQuery,
    response: {
      200: SapiModel.postSapiV1AssetConvertTransferResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Wallet'],
      summary: 'Convert Transfer (USER_DATA)',
      description:
        'Convert transfer, convert between BUSD and stablecoins.\nIf the clientId has been used before, will not do the convert transfer, the original transfer will be returned.\n\nWeight(UID): 5',
      operationId: 'postSapiV1AssetConvertTransfer',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/asset/convert-transfer/queryByPage', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1AssetConvertTransferQueryByPageQuery,
    response: {
      200: SapiModel.getSapiV1AssetConvertTransferQueryByPageResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Wallet'],
      summary: 'Query Convert Transfer (USER_DATA)',
      description: 'Weight(UID): 5',
      operationId: 'getSapiV1AssetConvertTransferQueryByPage',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/asset/ledger-transfer/cloud-mining/queryByPage', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1AssetLedgerTransferCloudMiningQueryByPageQuery,
    response: {
      200: SapiModel.getSapiV1AssetLedgerTransferCloudMiningQueryByPageResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Wallet'],
      summary: 'Get Cloud-Mining payment and refund history (USER_DATA)',
      description: 'The query of Cloud-Mining payment and refund history\n\nWeight(UID): 600',
      operationId: 'getSapiV1AssetLedgerTransferCloudMiningQueryByPage',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/account/apiRestrictions', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1AccountApiRestrictionsQuery,
    response: {
      200: SapiModel.getSapiV1AccountApiRestrictionsResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Wallet'],
      summary: 'Get API Key Permission (USER_DATA)',
      description: 'Weight(IP): 1',
      operationId: 'getSapiV1AccountApiRestrictions',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/capital/contract/convertible-coins', () => { throw new Error('Not implemented') }, {
    response: {
      200: SapiModel.getSapiV1CapitalContractConvertibleCoinsResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Wallet'],
      summary: 'Query auto-converting stable coins (USER_DATA)',
      description:
        "Get a user's auto-conversion settings in deposit/withdrawal\n\nWeight(UID): 600'",
      operationId: 'getSapiV1CapitalContractConvertibleCoins',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/capital/contract/convertible-coins', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1CapitalContractConvertibleCoinsQuery,
    response: {
      200: SapiModel.postSapiV1CapitalContractConvertibleCoinsResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Wallet'],
      summary: 'Switch on/off BUSD and stable coins conversion (USER_DATA) (USER_DATA)',
      description:
        "User can use it to turn on or turn off the BUSD auto-conversion from/to a specific stable coin.\n\nWeight(UID): 600'",
      operationId: 'postSapiV1CapitalContractConvertibleCoins',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/sub-account/virtualSubAccount', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1SubAccountVirtualSubAccountQuery,
    response: {
      200: SapiModel.postSapiV1SubAccountVirtualSubAccountResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Create a Virtual Sub-account(For Master Account)',
      description:
        '- This request will generate a virtual sub account under your master account.\n- You need to enable "trade" option for the api key which requests this endpoint.\n\nWeight(IP): 1',
      operationId: 'postSapiV1SubAccountVirtualSubAccount',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/sub-account/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1SubAccountListQuery,
    response: { 200: SapiModel.getSapiV1SubAccountListResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Query Sub-account List (For Master Account)',
      description: 'Weight(IP): 1',
      operationId: 'getSapiV1SubAccountList',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/sub-account/sub/transfer/history', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1SubAccountSubTransferHistoryQuery,
    response: {
      200: SapiModel.getSapiV1SubAccountSubTransferHistoryResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Sub-account Spot Asset Transfer History (For Master Account)',
      description:
        '- fromEmail and toEmail cannot be sent at the same time.\n- Return fromEmail equal master account email by default.\n\nWeight(IP): 1',
      operationId: 'getSapiV1SubAccountSubTransferHistory',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/sub-account/futures/internalTransfer', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1SubAccountFuturesInternalTransferQuery,
    response: {
      200: SapiModel.getSapiV1SubAccountFuturesInternalTransferResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Sub-account Futures Asset Transfer History (For Master Account)',
      description: 'Weight(IP): 1',
      operationId: 'getSapiV1SubAccountFuturesInternalTransfer',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/sub-account/futures/internalTransfer', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1SubAccountFuturesInternalTransferQuery,
    response: {
      200: SapiModel.postSapiV1SubAccountFuturesInternalTransferResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Sub-account Futures Asset Transfer (For Master Account)',
      description: '- Master account can transfer max 2000 times a minute\n\nWeight(IP): 1',
      operationId: 'postSapiV1SubAccountFuturesInternalTransfer',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v3/sub-account/assets', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV3SubAccountAssetsQuery,
    response: { 200: SapiModel.getSapiV3SubAccountAssetsResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Sub-account Assets (For Master Account)',
      description: 'Fetch sub-account assets\n\nWeight(IP): 1',
      operationId: 'getSapiV3SubAccountAssets',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/sub-account/spotSummary', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1SubAccountSpotSummaryQuery,
    response: {
      200: SapiModel.getSapiV1SubAccountSpotSummaryResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Sub-account Spot Assets Summary (For Master Account)',
      description: 'Get BTC valued asset summary of subaccounts.\n\nWeight(IP): 1',
      operationId: 'getSapiV1SubAccountSpotSummary',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/capital/deposit/subAddress', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1CapitalDepositSubAddressQuery,
    response: {
      200: SapiModel.getSapiV1CapitalDepositSubAddressResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Sub-account Spot Assets Summary (For Master Account)',
      description: 'Fetch sub-account deposit address\n\nWeight(IP): 1',
      operationId: 'getSapiV1CapitalDepositSubAddress',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/capital/deposit/subHisrec', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1CapitalDepositSubHisrecQuery,
    response: {
      200: SapiModel.getSapiV1CapitalDepositSubHisrecResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Sub-account Deposit History (For Master Account)',
      description: 'Fetch sub-account deposit history\n\nWeight(IP): 1',
      operationId: 'getSapiV1CapitalDepositSubHisrec',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/capital/deposit/credit-apply', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1CapitalDepositCreditApplyQuery,
    response: {
      200: SapiModel.postSapiV1CapitalDepositCreditApplyResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Wallet'],
      summary: 'One click arrival deposit apply (USER_DATA)',
      description: 'Apply deposit credit for expired address (One click arrival)\n\nWeight(IP): 1',
      operationId: 'postSapiV1CapitalDepositCreditApply',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/asset/wallet/balance', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1AssetWalletBalanceQuery,
    response: { 200: SapiModel.getSapiV1AssetWalletBalanceResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Wallet'],
      summary: 'Query User Wallet Balance (USER_DATA)',
      description: 'Query User Wallet Balance\n\nWeight(IP): 60',
      operationId: 'getSapiV1AssetWalletBalance',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/asset/custody/transfer-history', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1AssetCustodyTransferHistoryQuery,
    response: {
      200: SapiModel.getSapiV1AssetCustodyTransferHistoryResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Wallet'],
      summary: 'Query User Delegation History(For Master Account) (USER_DATA)',
      description: 'Query User Delegation History\n\nWeight(IP): 60',
      operationId: 'getSapiV1AssetCustodyTransferHistory',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/capital/deposit/address/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1CapitalDepositAddressListQuery,
    response: {
      200: SapiModel.getSapiV1CapitalDepositAddressListResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Wallet'],
      summary: 'Fetch deposit address list with network (USER_DATA)',
      description: 'Fetch deposit address list with network.\n\nWeight(IP): 10',
      operationId: 'getSapiV1CapitalDepositAddressList',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/spot/delist-schedule', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1SpotDelistScheduleQuery,
    response: { 200: SapiModel.getSapiV1SpotDelistScheduleResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Wallet'],
      summary: 'Get symbols delist schedule for spot (MARKET_DATA)',
      description: 'Get symbols delist schedule for spot\n\nWeight(IP): 100',
      operationId: 'getSapiV1SpotDelistSchedule',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/capital/withdraw/address/list', () => { throw new Error('Not implemented') }, {
    response: {
      200: SapiModel.getSapiV1CapitalWithdrawAddressListResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Wallet'],
      summary: 'Fetch withdraw address list (USER_DATA)',
      description: 'Fetch withdraw address list\n\nWeight(IP): 10',
      operationId: 'getSapiV1CapitalWithdrawAddressList',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/account/info', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1AccountInfoQuery,
    response: { 200: SapiModel.getSapiV1AccountInfoResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Wallet'],
      summary: 'Account info (USER_DATA)',
      description: 'Fetch account info detail.\n\nWeight(IP): 1',
      operationId: 'getSapiV1AccountInfo',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/sub-account/status', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1SubAccountStatusQuery,
    response: { 200: SapiModel.getSapiV1SubAccountStatusResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Sub-Account'],
      summary: "Sub-account's Status on Margin/Futures (For Master Account)",
      description:
        "- If no `email` sent, all sub-accounts' information will be returned.\n\nWeight(IP): 10",
      operationId: 'getSapiV1SubAccountStatus',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/sub-account/margin/enable', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1SubAccountMarginEnableQuery,
    response: {
      200: SapiModel.postSapiV1SubAccountMarginEnableResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Enable Margin for Sub-account (For Master Account)',
      description: 'Weight(IP): 1',
      operationId: 'postSapiV1SubAccountMarginEnable',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/sub-account/margin/account', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1SubAccountMarginAccountQuery,
    response: {
      200: SapiModel.getSapiV1SubAccountMarginAccountResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: "Detail on Sub-account's Margin Account (For Master Account)",
      description: 'Weight(IP): 10',
      operationId: 'getSapiV1SubAccountMarginAccount',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/sub-account/margin/accountSummary', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1SubAccountMarginAccountSummaryQuery,
    response: {
      200: SapiModel.getSapiV1SubAccountMarginAccountSummaryResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: "Summary of Sub-account's Margin Account (For Master Account)",
      description: 'Weight(IP): 10',
      operationId: 'getSapiV1SubAccountMarginAccountSummary',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/sub-account/futures/enable', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1SubAccountFuturesEnableQuery,
    response: {
      200: SapiModel.postSapiV1SubAccountFuturesEnableResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Enable Futures for Sub-account (For Master Account)',
      description: 'Weight(IP): 1',
      operationId: 'postSapiV1SubAccountFuturesEnable',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/sub-account/futures/account', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1SubAccountFuturesAccountQuery,
    response: {
      200: SapiModel.getSapiV1SubAccountFuturesAccountResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: "Detail on Sub-account's Futures Account (For Master Account)",
      description: 'Weight(IP): 10',
      operationId: 'getSapiV1SubAccountFuturesAccount',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/sub-account/futures/accountSummary', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1SubAccountFuturesAccountSummaryQuery,
    response: {
      200: SapiModel.getSapiV1SubAccountFuturesAccountSummaryResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: "Summary of Sub-account's Futures Account (For Master Account)",
      description: 'Weight(IP): 1',
      operationId: 'getSapiV1SubAccountFuturesAccountSummary',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/sub-account/futures/positionRisk', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1SubAccountFuturesPositionRiskQuery,
    response: {
      200: SapiModel.getSapiV1SubAccountFuturesPositionRiskResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Futures Position-Risk of Sub-account (For Master Account)',
      description: 'Weight(IP): 10',
      operationId: 'getSapiV1SubAccountFuturesPositionRisk',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/sub-account/futures/transfer', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1SubAccountFuturesTransferQuery,
    response: {
      200: SapiModel.postSapiV1SubAccountFuturesTransferResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Transfer for Sub-account (For Master Account)',
      description: 'Weight(IP): 1',
      operationId: 'postSapiV1SubAccountFuturesTransfer',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/sub-account/margin/transfer', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1SubAccountMarginTransferQuery,
    response: {
      200: SapiModel.postSapiV1SubAccountMarginTransferResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Margin Transfer for Sub-account (For Master Account)',
      description: 'Weight(IP): 1',
      operationId: 'postSapiV1SubAccountMarginTransfer',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/sub-account/transfer/subToSub', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1SubAccountTransferSubToSubQuery,
    response: {
      200: SapiModel.postSapiV1SubAccountTransferSubToSubResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Transfer to Sub-account of Same Master (For Sub-account)',
      description: 'Weight(IP): 1',
      operationId: 'postSapiV1SubAccountTransferSubToSub',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/sub-account/transfer/subToMaster', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1SubAccountTransferSubToMasterQuery,
    response: {
      200: SapiModel.postSapiV1SubAccountTransferSubToMasterResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Transfer to Master (For Sub-account)',
      description: 'Weight(IP): 1',
      operationId: 'postSapiV1SubAccountTransferSubToMaster',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/sub-account/transfer/subUserHistory', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1SubAccountTransferSubUserHistoryQuery,
    response: {
      200: SapiModel.getSapiV1SubAccountTransferSubUserHistoryResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Sub-account Transfer History (For Sub-account)',
      description:
        '- If `type` is not sent, the records of type 2: transfer out will be returned by default.\n- If `startTime` and `endTime` are not sent, the recent 30-day data will be returned.\n\nWeight(IP): 1',
      operationId: 'getSapiV1SubAccountTransferSubUserHistory',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/sub-account/universalTransfer', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1SubAccountUniversalTransferQuery,
    response: {
      200: SapiModel.getSapiV1SubAccountUniversalTransferResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Universal Transfer History (For Master Account)',
      description:
        '- `fromEmail` and `toEmail` cannot be sent at the same time.\n- Return `fromEmail` equal master account email by default.\n- The query time period must be less then 30 days.\n- If startTime and endTime not sent, return records of the last 30 days by default.\n\nWeight(IP): 1',
      operationId: 'getSapiV1SubAccountUniversalTransfer',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/sub-account/universalTransfer', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1SubAccountUniversalTransferQuery,
    response: {
      200: SapiModel.postSapiV1SubAccountUniversalTransferResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Universal Transfer (For Master Account)',
      description:
        '- You need to enable "internal transfer" option for the api key which requests this endpoint.\n- Transfer from master account by default if fromEmail is not sent.\n- Transfer to master account by default if toEmail is not sent.\n- Supported transfer scenarios:\n  - Master account SPOT transfer to sub-account SPOT,USDT_FUTURE,COIN_FUTURE,MARGIN(Cross),ISOLATED_MARGIN\n  - Sub-account SPOT,USDT_FUTURE,COIN_FUTURE,MARGIN(Cross),ISOLATED_MARGIN transfer to master account SPOT\n  - Transfer between two sub-account SPOT accounts\n\nWeight(IP): 1',
      operationId: 'postSapiV1SubAccountUniversalTransfer',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v2/sub-account/futures/account', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV2SubAccountFuturesAccountQuery,
    response: {
      200: SapiModel.getSapiV2SubAccountFuturesAccountResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: "Detail on Sub-account's Futures Account V2 (For Master Account)",
      description: 'Weight(IP): 1',
      operationId: 'getSapiV2SubAccountFuturesAccount',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v2/sub-account/futures/accountSummary', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV2SubAccountFuturesAccountSummaryQuery,
    response: {
      200: SapiModel.getSapiV2SubAccountFuturesAccountSummaryResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: "Summary of Sub-account's Futures Account V2 (For Master Account)",
      description: 'Weight(IP): 10',
      operationId: 'getSapiV2SubAccountFuturesAccountSummary',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v2/sub-account/futures/positionRisk', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV2SubAccountFuturesPositionRiskQuery,
    response: {
      200: SapiModel.getSapiV2SubAccountFuturesPositionRiskResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Futures Position-Risk of Sub-account V2 (For Master Account)',
      description: 'Weight(IP): 1',
      operationId: 'getSapiV2SubAccountFuturesPositionRisk',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/sub-account/blvt/enable', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1SubAccountBlvtEnableQuery,
    response: {
      200: SapiModel.postSapiV1SubAccountBlvtEnableResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Enable Leverage Token for Sub-account (For Master Account)',
      description: 'Weight(IP): 1',
      operationId: 'postSapiV1SubAccountBlvtEnable',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/managed-subaccount/deposit', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1ManagedSubaccountDepositQuery,
    response: {
      200: SapiModel.postSapiV1ManagedSubaccountDepositResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Deposit assets into the managed sub-account(For Investor Master Account)',
      description: 'Weight(IP): 1',
      operationId: 'postSapiV1ManagedSubaccountDeposit',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/managed-subaccount/asset', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1ManagedSubaccountAssetQuery,
    response: {
      200: SapiModel.getSapiV1ManagedSubaccountAssetResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Managed sub-account asset details(For Investor Master Account)',
      description: 'Weight(IP): 1',
      operationId: 'getSapiV1ManagedSubaccountAsset',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/managed-subaccount/withdraw', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1ManagedSubaccountWithdrawQuery,
    response: {
      200: SapiModel.postSapiV1ManagedSubaccountWithdrawResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Withdrawl assets from the managed sub-account(For Investor Master Account)',
      description: 'Weight(IP): 1',
      operationId: 'postSapiV1ManagedSubaccountWithdraw',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/managed-subaccount/accountSnapshot', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1ManagedSubaccountAccountSnapshotQuery,
    response: {
      200: SapiModel.getSapiV1ManagedSubaccountAccountSnapshotResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Managed sub-account snapshot (For Investor Master Account)',
      description:
        '- The query time period must be less then 30 days\n- Support query within the last one month only\n- If `startTime` and `endTime` not sent, return records of the last 7 days by default\n\nWeight(IP): 2400',
      operationId: 'getSapiV1ManagedSubaccountAccountSnapshot',
    },
  })
  .get('/sapi/v1/managed-subaccount/queryTransLogForInvestor', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1ManagedSubaccountQueryTransLogForInvestorQuery,
    response: {
      200: SapiModel.getSapiV1ManagedSubaccountQueryTransLogForInvestorResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Query Managed Sub Account Transfer Log (For Investor Master Account)',
      description:
        'Investor can use this api to query managed sub account transfer log. This endpoint is available for investor of Managed Sub-Account. A Managed Sub-Account is an account type for investors who value flexibility in asset allocation and account application, while delegating trades to a professional trading team.\n\nWeight(IP): 1',
      operationId: 'getSapiV1ManagedSubaccountQueryTransLogForInvestor',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/managed-subaccount/queryTransLogForTradeParent', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1ManagedSubaccountQueryTransLogForTradeParentQuery,
    response: {
      200: SapiModel.getSapiV1ManagedSubaccountQueryTransLogForTradeParentResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Query Managed Sub Account Transfer Log (For Trading Team Master Account)',
      description:
        'Trading team can use this api to query managed sub account transfer log. This endpoint is available for trading team of Managed Sub-Account. A Managed Sub-Account is an account type for investors who value flexibility in asset allocation and account application, while delegating trades to a professional trading team\n\nWeight(IP): 60',
      operationId: 'getSapiV1ManagedSubaccountQueryTransLogForTradeParent',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/managed-subaccount/fetch-future-asset', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1ManagedSubaccountFetchFutureAssetQuery,
    response: {
      200: SapiModel.getSapiV1ManagedSubaccountFetchFutureAssetResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Query Managed Sub-account Futures Asset Details (For Investor Master Account)',
      description: 'Investor can use this api to query managed sub account futures asset details',
      operationId: 'getSapiV1ManagedSubaccountFetchFutureAsset',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/managed-subaccount/marginAsset', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1ManagedSubaccountMarginAssetQuery,
    response: {
      200: SapiModel.getSapiV1ManagedSubaccountMarginAssetResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Query Managed Sub-account Margin Asset Details (For Investor Master Account)',
      description: 'Investor can use this api to query managed sub account margin asset details',
      operationId: 'getSapiV1ManagedSubaccountMarginAsset',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/managed-subaccount/info', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1ManagedSubaccountInfoQuery,
    response: {
      200: SapiModel.getSapiV1ManagedSubaccountInfoResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Query Managed Sub-account List (For Investor)',
      description: "Get investor's managed sub-account list.\n\nWeight(UID): 60",
      operationId: 'getSapiV1ManagedSubaccountInfo',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/managed-subaccount/deposit/address', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1ManagedSubaccountDepositAddressQuery,
    response: {
      200: SapiModel.getSapiV1ManagedSubaccountDepositAddressResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Get Managed Sub-account Deposit Address (For Investor Master Account)',
      description: "Get investor's managed sub-account deposit address\n\nWeight(UID): 1",
      operationId: 'getSapiV1ManagedSubaccountDepositAddress',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/managed-subaccount/query-trans-log', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1ManagedSubaccountQueryTransLogQuery,
    response: {
      200: SapiModel.getSapiV1ManagedSubaccountQueryTransLogResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Query Managed Sub Account Transfer Log (For Trading Team Sub Account)(USER_DATA)',
      description:
        'Query Managed Sub Account Transfer Log (For Trading Team Sub Account)\n\nWeight(UID): 60',
      operationId: 'getSapiV1ManagedSubaccountQueryTransLog',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/sub-account/subAccountApi/ipRestriction', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1SubAccountSubAccountApiIpRestrictionQuery,
    response: {
      200: SapiModel.getSapiV1SubAccountSubAccountApiIpRestrictionResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Get IP Restriction for a Sub-account API Key (For Master Account)',
      description: 'Weight(UID): 3000',
      operationId: 'getSapiV1SubAccountSubAccountApiIpRestriction',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/sapi/v1/sub-account/subAccountApi/ipRestriction/ipList', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.deleteSapiV1SubAccountSubAccountApiIpRestrictionIpListQuery,
    response: {
      200: SapiModel.deleteSapiV1SubAccountSubAccountApiIpRestrictionIpListResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Delete IP List for a Sub-account API Key (For Master Account)',
      description: 'Weight(UID): 3000',
      operationId: 'deleteSapiV1SubAccountSubAccountApiIpRestrictionIpList',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/sub-account/transaction-statistics', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1SubAccountTransactionStatisticsQuery,
    response: {
      200: SapiModel.getSapiV1SubAccountTransactionStatisticsResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Query Sub-account Transaction Statistics (For Master Account)',
      description:
        'Query Sub-account Transaction statistics (For Master Account).\n\nWeight(UID): 60',
      operationId: 'getSapiV1SubAccountTransactionStatistics',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/sub-account/eoptions/enable', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1SubAccountEoptionsEnableQuery,
    response: {
      200: SapiModel.postSapiV1SubAccountEoptionsEnableResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Enable Options for Sub-account (For Master Account)(USER_DATA)',
      description: 'Enable Options for Sub-account (For Master Account).\n\nWeight(IP): 1',
      operationId: 'postSapiV1SubAccountEoptionsEnable',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v2/sub-account/subAccountApi/ipRestriction', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV2SubAccountSubAccountApiIpRestrictionQuery,
    response: {
      200: SapiModel.postSapiV2SubAccountSubAccountApiIpRestrictionResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Update IP Restriction for Sub-Account API key (For Master Account)',
      description: 'Update IP Restriction for Sub-Account API key\n\nWeight(UID): 3000',
      operationId: 'postSapiV2SubAccountSubAccountApiIpRestriction',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v4/sub-account/assets', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV4SubAccountAssetsQuery,
    response: { 200: SapiModel.getSapiV4SubAccountAssetsResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Sub-Account'],
      summary: 'Query Sub-account Assets (For Master Account)',
      description: 'Fetch sub-account assets\n\nWeight(UID): 60',
      operationId: 'getSapiV4SubAccountAssets',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .put('/sapi/v1/userDataStream', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.putSapiV1UserDataStreamQuery,
    response: { 200: SapiModel.putSapiV1UserDataStreamResponse200, 400: 'Error' },
    detail: {
      tags: ['Margin Stream'],
      summary: 'Ping/Keep-alive a ListenKey (USER_STREAM)',
      description:
        "Keepalive a user data stream to prevent a time out. User data streams will close after 60 minutes. It's recommended to send a ping about every 30 minutes.\n\nWeight: 1",
      operationId: 'putSapiV1UserDataStream',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/userDataStream', () => { throw new Error('Not implemented') }, {
    response: { 200: SapiModel.postSapiV1UserDataStreamResponse200 },
    detail: {
      tags: ['Margin Stream'],
      summary: 'Create a ListenKey (USER_STREAM)',
      description:
        'Start a new user data stream.\nThe stream will close after 60 minutes unless a keepalive is sent. If the account has an active `listenKey`, that `listenKey` will be returned and its validity will be extended for 60 minutes.\n\nWeight: 1',
      operationId: 'postSapiV1UserDataStream',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/sapi/v1/userDataStream', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.deleteSapiV1UserDataStreamQuery,
    response: { 200: SapiModel.deleteSapiV1UserDataStreamResponse200, 400: 'Error' },
    detail: {
      tags: ['Margin Stream'],
      summary: 'Close a ListenKey (USER_STREAM)',
      description: 'Close out a user data stream.\n\nWeight: 1',
      operationId: 'deleteSapiV1UserDataStream',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .put('/sapi/v1/userDataStream/isolated', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.putSapiV1UserDataStreamIsolatedQuery,
    response: { 200: SapiModel.putSapiV1UserDataStreamIsolatedResponse200, 400: 'Error' },
    detail: {
      tags: ['Isolated Margin Stream'],
      summary: 'Ping/Keep-alive a Listen Key (USER_STREAM)',
      description:
        "Keepalive a user data stream to prevent a time out. User data streams will close after 60 minutes. It's recommended to send a ping about every 30 minutes.\n\nWeight: 1",
      operationId: 'putSapiV1UserDataStreamIsolated',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/userDataStream/isolated', () => { throw new Error('Not implemented') }, {
    response: { 200: SapiModel.postSapiV1UserDataStreamIsolatedResponse200 },
    detail: {
      tags: ['Isolated Margin Stream'],
      summary: 'Generate a Listen Key (USER_STREAM)',
      description:
        'Start a new user data stream.\nThe stream will close after 60 minutes unless a keepalive is sent. If the account has an active `listenKey`, that `listenKey` will be returned and its validity will be extended for 60 minutes.\n\nWeight: 1',
      operationId: 'postSapiV1UserDataStreamIsolated',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/sapi/v1/userDataStream/isolated', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.deleteSapiV1UserDataStreamIsolatedQuery,
    response: { 200: SapiModel.deleteSapiV1UserDataStreamIsolatedResponse200, 400: 'Error' },
    detail: {
      tags: ['Isolated Margin Stream'],
      summary: 'Close a ListenKey (USER_STREAM)',
      description: 'Close out a user data stream.\n\nWeight: 1',
      operationId: 'deleteSapiV1UserDataStreamIsolated',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/fiat/orders', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1FiatOrdersQuery,
    response: { 200: SapiModel.getSapiV1FiatOrdersResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Fiat'],
      summary: 'Fiat Deposit/Withdraw History (USER_DATA)',
      description:
        '- If beginTime and endTime are not sent, the recent 30-day data will be returned.\n\nWeight(UID): 90000',
      operationId: 'getSapiV1FiatOrders',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/fiat/payments', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1FiatPaymentsQuery,
    response: { 200: SapiModel.getSapiV1FiatPaymentsResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Fiat'],
      summary: 'Fiat Payments History (USER_DATA)',
      description:
        '- If beginTime and endTime are not sent, the recent 30-day data will be returned.\n\nWeight(IP): 1',
      operationId: 'getSapiV1FiatPayments',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/lending/project/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1LendingProjectListQuery,
    response: { 200: SapiModel.getSapiV1LendingProjectListResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Savings'],
      summary: 'Get Fixed/Activity Project List(USER_DATA)',
      description: 'Weight(IP): 1',
      operationId: 'getSapiV1LendingProjectList',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/lending/customizedFixed/purchase', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1LendingCustomizedFixedPurchaseQuery,
    response: {
      200: SapiModel.postSapiV1LendingCustomizedFixedPurchaseResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Savings'],
      summary: 'Purchase Fixed/Activity Project (USER_DATA)',
      description: 'Weight(IP): 1',
      operationId: 'postSapiV1LendingCustomizedFixedPurchase',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/lending/project/position/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1LendingProjectPositionListQuery,
    response: {
      200: SapiModel.getSapiV1LendingProjectPositionListResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Savings'],
      summary: 'Get Fixed/Activity Project Position (USER_DATA)',
      description: 'Weight(IP): 1',
      operationId: 'getSapiV1LendingProjectPositionList',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/lending/positionChanged', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1LendingPositionChangedQuery,
    response: {
      200: SapiModel.postSapiV1LendingPositionChangedResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Savings'],
      summary: 'Change Fixed/Activity Position to Daily Position (USER_DATA)',
      description: '- PositionId is mandatory parameter for fixed position.\n\nWeight(IP): 1',
      operationId: 'postSapiV1LendingPositionChanged',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/mining/pub/algoList', () => { throw new Error('Not implemented') }, {
    response: { 200: SapiModel.getSapiV1MiningPubAlgoListResponse200, 400: 'Error' },
    detail: {
      tags: ['Mining'],
      summary: 'Acquiring Algorithm (MARKET_DATA)',
      description: 'Weight(IP): 1',
      operationId: 'getSapiV1MiningPubAlgoList',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/mining/pub/coinList', () => { throw new Error('Not implemented') }, {
    response: { 200: SapiModel.getSapiV1MiningPubCoinListResponse200, 400: 'Error' },
    detail: {
      tags: ['Mining'],
      summary: 'Acquiring CoinName (MARKET_DATA)',
      description: 'Weight(IP): 1',
      operationId: 'getSapiV1MiningPubCoinList',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/mining/worker/detail', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MiningWorkerDetailQuery,
    response: { 200: SapiModel.getSapiV1MiningWorkerDetailResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Mining'],
      summary: 'Request for Detail Miner List (USER_DATA)',
      description: 'Weight(IP): 5',
      operationId: 'getSapiV1MiningWorkerDetail',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/mining/worker/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MiningWorkerListQuery,
    response: { 200: SapiModel.getSapiV1MiningWorkerListResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Mining'],
      summary: 'Request for Miner List (USER_DATA)',
      description: 'Weight(IP): 5',
      operationId: 'getSapiV1MiningWorkerList',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/mining/payment/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MiningPaymentListQuery,
    response: { 200: SapiModel.getSapiV1MiningPaymentListResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Mining'],
      summary: 'Earnings List (USER_DATA)',
      description: 'Weight(IP): 5',
      operationId: 'getSapiV1MiningPaymentList',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/mining/payment/other', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MiningPaymentOtherQuery,
    response: { 200: SapiModel.getSapiV1MiningPaymentOtherResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Mining'],
      summary: 'Extra Bonus List (USER_DATA)',
      description: 'Weight(IP): 5',
      operationId: 'getSapiV1MiningPaymentOther',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/mining/hash-transfer/config/details/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MiningHashTransferConfigDetailsListQuery,
    response: {
      200: SapiModel.getSapiV1MiningHashTransferConfigDetailsListResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Mining'],
      summary: 'Hashrate Resale List (USER_DATA)',
      description: 'Weight(IP): 5',
      operationId: 'getSapiV1MiningHashTransferConfigDetailsList',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/mining/hash-transfer/profit/details', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MiningHashTransferProfitDetailsQuery,
    response: {
      200: SapiModel.getSapiV1MiningHashTransferProfitDetailsResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Mining'],
      summary: 'Hashrate Resale Details (USER_DATA)',
      description: 'Weight(IP): 5',
      operationId: 'getSapiV1MiningHashTransferProfitDetails',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/mining/hash-transfer/config', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1MiningHashTransferConfigQuery,
    response: {
      200: SapiModel.postSapiV1MiningHashTransferConfigResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Mining'],
      summary: 'Hashrate Resale Request (USER_DATA)',
      description: 'Weight(IP): 5',
      operationId: 'postSapiV1MiningHashTransferConfig',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/mining/hash-transfer/config/cancel', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1MiningHashTransferConfigCancelQuery,
    response: {
      200: SapiModel.postSapiV1MiningHashTransferConfigCancelResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Mining'],
      summary: 'Cancel Hashrate Resale configuration (USER_DATA)',
      description: 'Weight(IP): 5',
      operationId: 'postSapiV1MiningHashTransferConfigCancel',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/mining/statistics/user/status', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MiningStatisticsUserStatusQuery,
    response: {
      200: SapiModel.getSapiV1MiningStatisticsUserStatusResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Mining'],
      summary: 'Statistic List (USER_DATA)',
      description: 'Weight(IP): 5',
      operationId: 'getSapiV1MiningStatisticsUserStatus',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/mining/statistics/user/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MiningStatisticsUserListQuery,
    response: {
      200: SapiModel.getSapiV1MiningStatisticsUserListResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Mining'],
      summary: 'Account List (USER_DATA)',
      description: 'Weight(IP): 5',
      operationId: 'getSapiV1MiningStatisticsUserList',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/mining/payment/uid', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1MiningPaymentUidQuery,
    response: { 200: SapiModel.getSapiV1MiningPaymentUidResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Mining'],
      summary: 'Mining Account Earning (USER_DATA)',
      description: 'Weight(IP): 5',
      operationId: 'getSapiV1MiningPaymentUid',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/futures/transfer', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1FuturesTransferQuery,
    response: { 200: SapiModel.getSapiV1FuturesTransferResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Futures'],
      summary: 'Get Future Account Transaction History List (USER_DATA)',
      description: 'Weight(IP): 10',
      operationId: 'getSapiV1FuturesTransfer',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/futures/transfer', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1FuturesTransferQuery,
    response: { 200: SapiModel.postSapiV1FuturesTransferResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Futures'],
      summary: 'New Future Account Transfer (USER_DATA)',
      description: 'Execute transfer between spot account and futures account.\n\nWeight(IP): 1',
      operationId: 'postSapiV1FuturesTransfer',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/futures/histDataLink', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1FuturesHistDataLinkQuery,
    response: {
      200: SapiModel.getSapiV1FuturesHistDataLinkResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Futures'],
      summary: 'Get Future TickLevel Orderbook Historical Data Download Link (USER_DATA)',
      description: 'Weight(IP): 1',
      operationId: 'getSapiV1FuturesHistDataLink',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/algo/futures/newOrderVp', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1AlgoFuturesNewOrderVpQuery,
    response: {
      200: SapiModel.postSapiV1AlgoFuturesNewOrderVpResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Futures Algo'],
      summary: 'Volume Participation(VP) New Order (TRADE)',
      description:
        'Send in a VP new order. Only support on USDⓈ-M Contracts.\n\n- You need to enable `Futures Trading Permission` for the api key which requests this endpoint.\n- Base URL: https://api.binance.com\n\n- Total Algo open orders max allowed: 10 orders.\n- Leverage of symbols and position mode will be the same as your futures account settings. You can set up through the trading page or fapi.\n- Receiving "success": true does not mean that your order will be executed. Please use the query order endpoints(GET sapi/v1/algo/futures/openOrders or GET sapi/v1/algo/futures/historicalOrders) to check the order status. For example: Your futures balance is insufficient, or open position with reduce only or position side is inconsistent with your own setting. In these cases you will receive "success": true, but the order status will be expired after we check it.\n\nWeight(UID): 3000',
      operationId: 'postSapiV1AlgoFuturesNewOrderVp',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/algo/futures/newOrderTwap', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1AlgoFuturesNewOrderTwapQuery,
    response: {
      200: SapiModel.postSapiV1AlgoFuturesNewOrderTwapResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Futures Algo'],
      summary: 'Time-Weighted Average Price(Twap) New Order (TRADE)',
      description:
        'Send in a Twap new order. Only support on USDⓈ-M Contracts.\n\nYou need to enable Futures Trading Permission for the api key which requests this endpoint.\nBase URL: https://api.binance.com\n\n- Total Algo open orders max allowed: 10 orders.\n- Leverage of symbols and position mode will be the same as your futures account settings. You can set up through the trading page or fapi.\n- Receiving "success": true does not mean that your order will be executed. Please use the query order endpoints(GET sapi/v1/algo/futures/openOrders or GET sapi/v1/algo/futures/historicalOrders) to check the order status. For example: Your futures balance is insufficient, or open position with reduce only or position side is inconsistent with your own setting. In these cases you will receive "success": true, but the order status will be expired after we check it.\n- quantity * 60 / duration should be larger than minQty\n- duration cannot be less than 5 mins or more than 24 hours.\n- For delivery contracts, TWAP end time should be one hour earlier than the delivery time of the symbol.\n\nWeight(UID): 3000',
      operationId: 'postSapiV1AlgoFuturesNewOrderTwap',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/sapi/v1/algo/futures/order', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.deleteSapiV1AlgoFuturesOrderQuery,
    response: {
      200: SapiModel.deleteSapiV1AlgoFuturesOrderResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Futures Algo'],
      summary: 'Cancel Algo Order(TRADE)',
      description:
        'Cancel an active order.\n- You need to enable Futures Trading Permission for the api key which requests this endpoint.\n- Base URL: https://api.binance.com\n\nWeight(IP): 1',
      operationId: 'deleteSapiV1AlgoFuturesOrder',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/algo/futures/openOrders', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1AlgoFuturesOpenOrdersQuery,
    response: {
      200: SapiModel.getSapiV1AlgoFuturesOpenOrdersResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Futures Algo'],
      summary: 'Query Current Algo Open Orders (USER_DATA)',
      description:
        '- You need to enable Futures Trading Permission for the api key which requests this endpoint.\n- Base URL: https://api.binance.com\n\nWeight(IP): 1',
      operationId: 'getSapiV1AlgoFuturesOpenOrders',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/algo/futures/historicalOrders', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1AlgoFuturesHistoricalOrdersQuery,
    response: {
      200: SapiModel.getSapiV1AlgoFuturesHistoricalOrdersResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Futures Algo'],
      summary: 'Query Historical Algo Orders (USER_DATA)',
      description:
        '- You need to enable Futures Trading Permission for the api key which requests this endpoint.\n- Base URL: https://api.binance.com\n\nWeight(IP): 1',
      operationId: 'getSapiV1AlgoFuturesHistoricalOrders',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/algo/futures/subOrders', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1AlgoFuturesSubOrdersQuery,
    response: {
      200: SapiModel.getSapiV1AlgoFuturesSubOrdersResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Futures Algo'],
      summary: 'Query Sub Orders (USER_DATA)',
      description:
        '- You need to enable Futures Trading Permission for the api key which requests this endpoint.\n- Base URL: https://api.binance.com\n\nWeight(IP): 1',
      operationId: 'getSapiV1AlgoFuturesSubOrders',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/algo/spot/newOrderTwap', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1AlgoSpotNewOrderTwapQuery,
    response: {
      200: SapiModel.postSapiV1AlgoSpotNewOrderTwapResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Spot Algo'],
      summary: 'Time-Weighted Average Price (Twap) New Order',
      description: 'Place a new spot TWAP order with Algo service.\n\nWeight(UID): 3000',
      operationId: 'postSapiV1AlgoSpotNewOrderTwap',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/sapi/v1/algo/spot/order', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.deleteSapiV1AlgoSpotOrderQuery,
    response: { 200: SapiModel.deleteSapiV1AlgoSpotOrderResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Spot Algo'],
      summary: 'Cancel Algo Order',
      description: 'Cancel an open TWAP order\n\nWeight(IP): 1',
      operationId: 'deleteSapiV1AlgoSpotOrder',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/algo/spot/openOrders', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1AlgoSpotOpenOrdersQuery,
    response: { 200: SapiModel.getSapiV1AlgoSpotOpenOrdersResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Spot Algo'],
      summary: 'Query Current Algo Open Orders',
      description: 'Get all open SPOT TWAP orders\n\nWeight(IP): 1',
      operationId: 'getSapiV1AlgoSpotOpenOrders',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/algo/spot/historicalOrders', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1AlgoSpotHistoricalOrdersQuery,
    response: {
      200: SapiModel.getSapiV1AlgoSpotHistoricalOrdersResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Spot Algo'],
      summary: 'Query Historical Algo Orders',
      description: 'Get all historical SPOT TWAP orders\n\nWeight(IP): 1',
      operationId: 'getSapiV1AlgoSpotHistoricalOrders',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/algo/spot/subOrders', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1AlgoSpotSubOrdersQuery,
    response: { 200: SapiModel.getSapiV1AlgoSpotSubOrdersResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Spot Algo'],
      summary: 'Query Sub Orders',
      description: 'Get respective sub orders for a specified algoId\n\nWeight(IP): 1',
      operationId: 'getSapiV1AlgoSpotSubOrders',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/portfolio/account', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1PortfolioAccountQuery,
    response: { 200: SapiModel.getSapiV1PortfolioAccountResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Portfolio Margin'],
      summary: 'Portfolio Margin Account (USER_DATA)',
      description: "Get the account info\n\n'Weight(IP): 1'",
      operationId: 'getSapiV1PortfolioAccount',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/portfolio/collateralRate', () => { throw new Error('Not implemented') }, {
    response: { 200: SapiModel.getSapiV1PortfolioCollateralRateResponse200, 400: 'Error' },
    detail: {
      tags: ['Portfolio Margin'],
      summary: 'Portfolio Margin Collateral Rate (MARKET_DATA)',
      description: 'Portfolio Margin Collateral Rate.\n\nWeight(IP): 50',
      operationId: 'getSapiV1PortfolioCollateralRate',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v2/portfolio/collateralRate', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV2PortfolioCollateralRateQuery,
    response: {
      200: SapiModel.getSapiV2PortfolioCollateralRateResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Portfolio Margin'],
      summary: 'Portfolio Margin Pro Tiered Collateral Rate(USER_DATA)',
      description: 'Portfolio Margin PRO Tiered Collateral Rate\n\nWeight(IP): 50',
      operationId: 'getSapiV2PortfolioCollateralRate',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/portfolio/pmLoan', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1PortfolioPmLoanQuery,
    response: { 200: SapiModel.getSapiV1PortfolioPmLoanResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Portfolio Margin'],
      summary: 'Portfolio Margin Bankruptcy Loan Amount (USER_DATA)',
      description: 'Query Portfolio Margin Bankruptcy Loan Amount.\n\nWeight(UID): 500',
      operationId: 'getSapiV1PortfolioPmLoan',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/portfolio/repay', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1PortfolioRepayQuery,
    response: { 200: SapiModel.postSapiV1PortfolioRepayResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Portfolio Margin'],
      summary: 'Portfolio Margin Bankruptcy Loan Repay (USER_DATA)',
      description: 'Repay Portfolio Margin Bankruptcy Loan.\n\nWeight(UID): 3000',
      operationId: 'postSapiV1PortfolioRepay',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/portfolio/interest-history', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1PortfolioInterestHistoryQuery,
    response: {
      200: SapiModel.getSapiV1PortfolioInterestHistoryResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Portfolio Margin'],
      summary: 'Query Classic Portfolio Margin Negative Balance Interest History (USER_DATA)',
      description:
        'Query interest history of negative balance for portfolio margin.\n\nWeight(IP): 50',
      operationId: 'getSapiV1PortfolioInterestHistory',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/portfolio/asset-index-price', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1PortfolioAssetIndexPriceQuery,
    response: { 200: SapiModel.getSapiV1PortfolioAssetIndexPriceResponse200, 400: 'Error' },
    detail: {
      tags: ['Portfolio Margin'],
      summary: 'Query Portfolio Margin Asset Index Price (MARKET_DATA)',
      description:
        'Query Portfolio Margin Asset Index Price\n\nWeight(IP):\n- 1 if send asset\n- 50 if not send asset',
      operationId: 'getSapiV1PortfolioAssetIndexPrice',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/portfolio/auto-collection', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1PortfolioAutoCollectionQuery,
    response: {
      200: SapiModel.postSapiV1PortfolioAutoCollectionResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Portfolio Margin'],
      summary: 'Fund Auto-collection (USER_DATA)',
      description:
        'Transfers all assets from Futures Account to Margin account\n\nWeight(IP): 1500',
      operationId: 'postSapiV1PortfolioAutoCollection',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/portfolio/bnb-transfer', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1PortfolioBnbTransferQuery,
    response: {
      200: SapiModel.postSapiV1PortfolioBnbTransferResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Portfolio Margin'],
      summary: 'BNB Transfer (USER_DATA)',
      description:
        'BNB transfer can be between Margin Account and USDM Account\n\nWeight(IP): 1500',
      operationId: 'postSapiV1PortfolioBnbTransfer',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/portfolio/repay-futures-switch', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1PortfolioRepayFuturesSwitchQuery,
    response: {
      200: SapiModel.getSapiV1PortfolioRepayFuturesSwitchResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Portfolio Margin'],
      summary: 'Get Auto-repay-futures Status (USER_DATA)',
      description: 'Query Auto-repay-futures Status\n\nWeight(IP): 30',
      operationId: 'getSapiV1PortfolioRepayFuturesSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/portfolio/repay-futures-switch', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1PortfolioRepayFuturesSwitchQuery,
    response: {
      200: SapiModel.postSapiV1PortfolioRepayFuturesSwitchResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Portfolio Margin'],
      summary: 'Change Auto-repay-futures Status (USER_DATA)',
      description: 'Change Auto-repay-futures Status\n\nWeight(IP): 1500',
      operationId: 'postSapiV1PortfolioRepayFuturesSwitch',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/portfolio/repay-futures-negative-balance', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1PortfolioRepayFuturesNegativeBalanceQuery,
    response: {
      200: SapiModel.postSapiV1PortfolioRepayFuturesNegativeBalanceResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Portfolio Margin'],
      summary: 'Repay futures Negative Balance (USER_DATA)',
      description: 'Repay futures Negative Balance\n\nWeight(IP): 1500',
      operationId: 'postSapiV1PortfolioRepayFuturesNegativeBalance',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/portfolio/margin-asset-leverage', () => { throw new Error('Not implemented') }, {
    response: {
      200: SapiModel.getSapiV1PortfolioMarginAssetLeverageResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Portfolio Margin'],
      summary: 'Get Portfolio Margin Asset Leverage (USER_DATA)',
      description: 'Weight(IP): 50',
      operationId: 'getSapiV1PortfolioMarginAssetLeverage',
    },
  })
  .post('/sapi/v1/portfolio/asset-collection', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1PortfolioAssetCollectionQuery,
    response: {
      200: SapiModel.postSapiV1PortfolioAssetCollectionResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Portfolio Margin'],
      summary: 'Fund Collection by Asset (USER_DATA)',
      description:
        'Transfers specific asset from Futures Account to Margin account\n\nWeight(IP): 60',
      operationId: 'postSapiV1PortfolioAssetCollection',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/blvt/tokenInfo', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1BlvtTokenInfoQuery,
    response: { 200: SapiModel.getSapiV1BlvtTokenInfoResponse200, 400: 'Error' },
    detail: {
      tags: ['BLVT'],
      summary: 'BLVT Info (MARKET_DATA)',
      description: 'Weight(IP): 1',
      operationId: 'getSapiV1BlvtTokenInfo',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/blvt/subscribe', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1BlvtSubscribeQuery,
    response: { 200: SapiModel.postSapiV1BlvtSubscribeResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['BLVT'],
      summary: 'Subscribe BLVT (USER_DATA)',
      description: 'Weight(IP): 1',
      operationId: 'postSapiV1BlvtSubscribe',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/blvt/subscribe/record', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1BlvtSubscribeRecordQuery,
    response: {
      200: SapiModel.getSapiV1BlvtSubscribeRecordResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['BLVT'],
      summary: 'Query Subscription Record (USER_DATA)',
      description: '- Only the data of the latest 90 days is available\n\nWeight(IP): 1',
      operationId: 'getSapiV1BlvtSubscribeRecord',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/blvt/redeem', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1BlvtRedeemQuery,
    response: { 200: SapiModel.postSapiV1BlvtRedeemResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['BLVT'],
      summary: 'Redeem BLVT (USER_DATA)',
      description: 'Weight(IP): 1',
      operationId: 'postSapiV1BlvtRedeem',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/blvt/redeem/record', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1BlvtRedeemRecordQuery,
    response: { 200: SapiModel.getSapiV1BlvtRedeemRecordResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['BLVT'],
      summary: 'Redemption Record (USER_DATA)',
      description: '- Only the data of the latest 90 days is available\n\nWeight(IP): 1',
      operationId: 'getSapiV1BlvtRedeemRecord',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/blvt/userLimit', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1BlvtUserLimitQuery,
    response: { 200: SapiModel.getSapiV1BlvtUserLimitResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['BLVT'],
      summary: 'BLVT User Limit Info (USER_DATA)',
      description: 'Weight(IP): 1',
      operationId: 'getSapiV1BlvtUserLimit',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/c2c/orderMatch/listUserOrderHistory', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1C2cOrderMatchListUserOrderHistoryQuery,
    response: {
      200: SapiModel.getSapiV1C2cOrderMatchListUserOrderHistoryResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['C2C'],
      summary: 'Get C2C Trade History (USER_DATA)',
      description:
        '- If startTimestamp and endTimestamp are not sent, the recent 30-day data will be returned.\n- The max interval between startTimestamp and endTimestamp is 30 days.\n\nWeight(IP): 1',
      operationId: 'getSapiV1C2cOrderMatchListUserOrderHistory',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/loan/vip/ongoing/orders', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1LoanVipOngoingOrdersQuery,
    response: {
      200: SapiModel.getSapiV1LoanVipOngoingOrdersResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['VIP Loans'],
      summary: 'Get VIP Loan Ongoing Orders (USER_DATA)',
      description: 'VIP loan is available for VIP users only.\n\nWeight(IP): 400',
      operationId: 'getSapiV1LoanVipOngoingOrders',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/loan/vip/repay', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1LoanVipRepayQuery,
    response: { 200: SapiModel.postSapiV1LoanVipRepayResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['VIP Loans'],
      summary: 'VIP Loan Repay (TRADE)',
      description: 'VIP loan is available for VIP users only.\n\nWeight(UID): 6000',
      operationId: 'postSapiV1LoanVipRepay',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/loan/vip/repay/history', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1LoanVipRepayHistoryQuery,
    response: {
      200: SapiModel.getSapiV1LoanVipRepayHistoryResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['VIP Loans'],
      summary: 'Get VIP Loan Repayment History (USER_DATA)',
      description: 'VIP loan is available for VIP users only.\n\nWeight(IP): 400',
      operationId: 'getSapiV1LoanVipRepayHistory',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/loan/vip/collateral/account', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1LoanVipCollateralAccountQuery,
    response: {
      200: SapiModel.getSapiV1LoanVipCollateralAccountResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['VIP Loans'],
      summary: 'Check Locked Value of VIP Collateral Account (USER_DATA)',
      description: 'VIP loan is available for VIP users only.\n\nWeight(IP): 6000',
      operationId: 'getSapiV1LoanVipCollateralAccount',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/loan/vip/borrow', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1LoanVipBorrowQuery,
    response: { 200: SapiModel.postSapiV1LoanVipBorrowResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['VIP Loans'],
      summary: 'VIP Loan Borrow',
      description: 'VIP loan is available for VIP users only.\n\nWeight(UID): 6000',
      operationId: 'postSapiV1LoanVipBorrow',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/loan/vip/loanable/data', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1LoanVipLoanableDataQuery,
    response: {
      200: SapiModel.getSapiV1LoanVipLoanableDataResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['VIP Loans'],
      summary: 'Get Loanable Assets Data',
      description:
        'Get interest rate and borrow limit of loanable assets. The borrow limit is shown in USD value.\n\nWeight(IP): 400',
      operationId: 'getSapiV1LoanVipLoanableData',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/loan/vip/collateral/data', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1LoanVipCollateralDataQuery,
    response: {
      200: SapiModel.getSapiV1LoanVipCollateralDataResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['VIP Loans'],
      summary: 'Get Collateral Asset Data (USER_DATA)',
      description: 'Get collateral asset data.\n\nWeight(IP): 400',
      operationId: 'getSapiV1LoanVipCollateralData',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/loan/vip/request/data', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1LoanVipRequestDataQuery,
    response: { 200: SapiModel.getSapiV1LoanVipRequestDataResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['VIP Loans'],
      summary: 'Query Application Status (USER_DATA)',
      description: 'Get Application Status\n\nWeight(UID): 400',
      operationId: 'getSapiV1LoanVipRequestData',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/loan/vip/request/interestRate', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1LoanVipRequestInterestRateQuery,
    response: {
      200: SapiModel.getSapiV1LoanVipRequestInterestRateResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['VIP Loans'],
      summary: 'Get Borrow Interest Rate (USER_DATA)',
      description: 'Get borrow interest rate.\n\nWeight(UID): 400',
      operationId: 'getSapiV1LoanVipRequestInterestRate',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/loan/vip/renew', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1LoanVipRenewQuery,
    response: { 200: SapiModel.postSapiV1LoanVipRenewResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['VIP Loans'],
      summary: 'VIP Loan Renew',
      description: 'VIP loan is available for VIP users only.\n\nWeight(UID): 6000',
      operationId: 'postSapiV1LoanVipRenew',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/loan/income', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1LoanIncomeQuery,
    response: { 200: SapiModel.getSapiV1LoanIncomeResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Crypto Loans'],
      summary: 'Get Crypto Loans Income History (USER_DATA)',
      description:
        '- If startTime and endTime are not sent, the recent 7-day data will be returned.\n- The max interval between startTime and endTime is 30 days.\n\nWeight(UID): 6000',
      operationId: 'getSapiV1LoanIncome',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/loan/borrow', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1LoanBorrowQuery,
    response: { 200: SapiModel.postSapiV1LoanBorrowResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Crypto Loans'],
      summary: 'Crypto Loan Borrow (TRADE)',
      description: 'Weight(UID): 6000',
      operationId: 'postSapiV1LoanBorrow',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/loan/borrow/history', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1LoanBorrowHistoryQuery,
    response: { 200: SapiModel.getSapiV1LoanBorrowHistoryResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Crypto Loans'],
      summary: 'Get Crypto Loans Borrow History (USER_DATA)',
      description:
        '- If startTime and endTime are not sent, the recent 90-day data will be returned.\n- The max interval between startTime and endTime is 180 days.\n\nWeight(IP): 400',
      operationId: 'getSapiV1LoanBorrowHistory',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/loan/ongoing/orders', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1LoanOngoingOrdersQuery,
    response: { 200: SapiModel.getSapiV1LoanOngoingOrdersResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Crypto Loans'],
      summary: 'Get Loan Ongoing Orders (USER_DATA)',
      description: 'Weight(IP): 300',
      operationId: 'getSapiV1LoanOngoingOrders',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/loan/repay', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1LoanRepayQuery,
    response: { 200: SapiModel.postSapiV1LoanRepayResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Crypto Loans'],
      summary: 'Crypto Loan Repay (TRADE)',
      description: 'Weight(UID): 6000',
      operationId: 'postSapiV1LoanRepay',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/loan/repay/history', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1LoanRepayHistoryQuery,
    response: { 200: SapiModel.getSapiV1LoanRepayHistoryResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Crypto Loans'],
      summary: 'Get Loan Repayment History (USER_DATA)',
      description:
        'If startTime and endTime are not sent, the recent 90-day data will be returned.\nThe max interval between startTime and endTime is 180 days.\n\nWeight(IP): 400',
      operationId: 'getSapiV1LoanRepayHistory',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/loan/adjust/ltv', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1LoanAdjustLtvQuery,
    response: { 200: SapiModel.postSapiV1LoanAdjustLtvResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Crypto Loans'],
      summary: 'Crypto Loan Adjust LTV (TRADE)',
      description: 'Weight(UID): 6000',
      operationId: 'postSapiV1LoanAdjustLtv',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/loan/ltv/adjustment/history', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1LoanLtvAdjustmentHistoryQuery,
    response: {
      200: SapiModel.getSapiV1LoanLtvAdjustmentHistoryResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Crypto Loans'],
      summary: 'Get Loan LTV Adjustment History (USER_DATA)',
      description:
        'If startTime and endTime are not sent, the recent 90-day data will be returned.\nThe max interval between startTime and endTime is 180 days.\n\nWeight(IP): 400',
      operationId: 'getSapiV1LoanLtvAdjustmentHistory',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/loan/loanable/data', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1LoanLoanableDataQuery,
    response: { 200: SapiModel.getSapiV1LoanLoanableDataResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Crypto Loans'],
      summary: 'Get Loanable Assets Data (USER_DATA)',
      description:
        'Get interest rate and borrow limit of loanable assets. The borrow limit is shown in USD value.\n\nWeight(IP): 400',
      operationId: 'getSapiV1LoanLoanableData',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/loan/collateral/data', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1LoanCollateralDataQuery,
    response: { 200: SapiModel.getSapiV1LoanCollateralDataResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Crypto Loans'],
      summary: 'Get Collateral Assets Data (USER_DATA)',
      description:
        'Get LTV information and collateral limit of collateral assets. The collateral limit is shown in USD value.\n\nWeight(IP): 400',
      operationId: 'getSapiV1LoanCollateralData',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/loan/repay/collateral/rate', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1LoanRepayCollateralRateQuery,
    response: {
      200: SapiModel.getSapiV1LoanRepayCollateralRateResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Crypto Loans'],
      summary: 'Check Collateral Repay Rate (USER_DATA)',
      description:
        'Get the the rate of collateral coin / loan coin when using collateral repay, the rate will be valid within 8 second.\n\nWeight(IP): 6000',
      operationId: 'getSapiV1LoanRepayCollateralRate',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/loan/customize/margin_call', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1LoanCustomizeMargin_callQuery,
    response: {
      200: SapiModel.postSapiV1LoanCustomizeMargin_callResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Crypto Loans'],
      summary: 'Crypto Loan Customize Margin Call (TRADE)',
      description: 'Customize margin call for ongoing orders only.\n\nWeight(UID): 6000',
      operationId: 'postSapiV1LoanCustomizeMargin_call',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v2/loan/flexible/borrow', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV2LoanFlexibleBorrowQuery,
    response: {
      200: SapiModel.postSapiV2LoanFlexibleBorrowResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Crypto Loans'],
      summary: 'Borrow - Flexible Loan Borrow (TRADE)',
      description: '- Only available for master account\n\nWeight(UID): 6000',
      operationId: 'postSapiV2LoanFlexibleBorrow',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v2/loan/flexible/ongoing/orders', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV2LoanFlexibleOngoingOrdersQuery,
    response: {
      200: SapiModel.getSapiV2LoanFlexibleOngoingOrdersResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Crypto Loans'],
      summary: 'Borrow - Get Flexible Loan Ongoing Orders (USER_DATA)',
      description: '\nWeight(IP): 300',
      operationId: 'getSapiV2LoanFlexibleOngoingOrders',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v2/loan/flexible/borrow/history', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV2LoanFlexibleBorrowHistoryQuery,
    response: {
      200: SapiModel.getSapiV2LoanFlexibleBorrowHistoryResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Crypto Loans'],
      summary: 'Borrow - Get Flexible Loan Borrow History (USER_DATA)',
      description:
        '- If startTime and endTime are not sent, the recent 90-day data will be returned.\n- The max interval between startTime and endTime is 180 days.\n\nWeight(IP): 400',
      operationId: 'getSapiV2LoanFlexibleBorrowHistory',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v2/loan/flexible/repay', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV2LoanFlexibleRepayQuery,
    response: { 200: SapiModel.postSapiV2LoanFlexibleRepayResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Crypto Loans'],
      summary: 'Repay - Flexible Loan Repay (TRADE)',
      description: '- repayAmount is mandatory even fullRepayment = FALSE\n\nWeight(IP): 6000',
      operationId: 'postSapiV2LoanFlexibleRepay',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v2/loan/flexible/repay/history', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV2LoanFlexibleRepayHistoryQuery,
    response: {
      200: SapiModel.getSapiV2LoanFlexibleRepayHistoryResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Crypto Loans'],
      summary: 'Repay - Get Flexible Loan Repayment History (USER_DATA)',
      description:
        '- If startTime and endTime are not sent, the recent 90-day data will be returned.\n- The max interval between startTime and endTime is 180 days.\n\nWeight(IP): 400',
      operationId: 'getSapiV2LoanFlexibleRepayHistory',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v2/loan/flexible/adjust/ltv', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV2LoanFlexibleAdjustLtvQuery,
    response: {
      200: SapiModel.postSapiV2LoanFlexibleAdjustLtvResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Crypto Loans'],
      summary: 'Adjust LTV - Flexible Loan Adjust LTV (TRADE)',
      description:
        '- API Key needs Spot & Margin Trading permission for this endpoint\n\nWeight(UID): 6000',
      operationId: 'postSapiV2LoanFlexibleAdjustLtv',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v2/loan/flexible/ltv/adjustment/history', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV2LoanFlexibleLtvAdjustmentHistoryQuery,
    response: {
      200: SapiModel.getSapiV2LoanFlexibleLtvAdjustmentHistoryResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Crypto Loans'],
      summary: 'Adjust LTV - Get Flexible Loan LTV Adjustment History (USER_DATA)',
      description:
        '- If startTime and endTime are not sent, the recent 90-day data will be returned.\n- The max interval between startTime and endTime is 180 days.\n\nWeight(IP): 400',
      operationId: 'getSapiV2LoanFlexibleLtvAdjustmentHistory',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v2/loan/flexible/loanable/data', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV2LoanFlexibleLoanableDataQuery,
    response: {
      200: SapiModel.getSapiV2LoanFlexibleLoanableDataResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Crypto Loans'],
      summary: 'Get Flexible Loan Assets Data (USER_DATA)',
      description:
        'Get interest rate and borrow limit of flexible loanable assets. The borrow limit is shown in USD value.\n\nWeight(IP): 400',
      operationId: 'getSapiV2LoanFlexibleLoanableData',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v2/loan/flexible/collateral/data', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV2LoanFlexibleCollateralDataQuery,
    response: {
      200: SapiModel.getSapiV2LoanFlexibleCollateralDataResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Crypto Loans'],
      summary: 'Get Flexible Loan Collateral Assets Data (USER_DATA)',
      description:
        "Get LTV information and collateral limit of flexible loan's collateral assets. The collateral limit is shown in USD value.\n\nWeight(IP): 400",
      operationId: 'getSapiV2LoanFlexibleCollateralData',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/pay/transactions', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1PayTransactionsQuery,
    response: { 200: SapiModel.getSapiV1PayTransactionsResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Pay'],
      summary: 'Get Pay Trade History (USER_DATA)',
      description:
        "- If startTime and endTime are not sent, the recent 90 days' data will be returned.\n- The max interval between startTime and endTime is 90 days.\n- Support for querying orders within the last 18 months.\n\nWeight(UID): 3000",
      operationId: 'getSapiV1PayTransactions',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/convert/exchangeInfo', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1ConvertExchangeInfoQuery,
    response: {
      200: SapiModel.getSapiV1ConvertExchangeInfoResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Convert'],
      summary: 'List All Convert Pairs',
      description:
        'Query for all convertible token pairs and the tokens’ respective upper/lower limits\n\nWeight(IP): 3000',
      operationId: 'getSapiV1ConvertExchangeInfo',
    },
  })
  .get('/sapi/v1/convert/assetInfo', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1ConvertAssetInfoQuery,
    response: { 200: SapiModel.getSapiV1ConvertAssetInfoResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Convert'],
      summary: 'Query order quantity precision per asset (USER_DATA)',
      description: 'Query for supported asset precision information\n\nWeight(IP): 100',
      operationId: 'getSapiV1ConvertAssetInfo',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/convert/getQuote', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1ConvertGetQuoteQuery,
    response: { 200: SapiModel.postSapiV1ConvertGetQuoteResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Convert'],
      summary: 'Send quote request (USER_DATA)',
      description: 'Request a quote for the requested token pairs\n\nWeight(UID): 200',
      operationId: 'postSapiV1ConvertGetQuote',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/convert/acceptQuote', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1ConvertAcceptQuoteQuery,
    response: {
      200: SapiModel.postSapiV1ConvertAcceptQuoteResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Convert'],
      summary: 'Accept Quote (TRADE)',
      description: 'Accept the offered quote by quote ID.\n\nWeight(UID): 500',
      operationId: 'postSapiV1ConvertAcceptQuote',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/convert/orderStatus', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1ConvertOrderStatusQuery,
    response: { 200: SapiModel.getSapiV1ConvertOrderStatusResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Convert'],
      summary: 'Order status (USER_DATA)',
      description: 'Query order status by order ID.\n\nWeight(UID): 100',
      operationId: 'getSapiV1ConvertOrderStatus',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/convert/limit/placeOrder', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1ConvertLimitPlaceOrderQuery,
    response: {
      200: SapiModel.postSapiV1ConvertLimitPlaceOrderResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Convert'],
      summary: 'Place limit order (USER_DATA)',
      description:
        'Enable users to place a limit order\n\n- baseAsset or quoteAsset can be determined via exchangeInfo endpoint.\n- Limit price is defined from baseAsset to quoteAsset.\n- Either baseAmount or quoteAmount is used.\n\nWeight(UID): 500',
      operationId: 'postSapiV1ConvertLimitPlaceOrder',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/convert/limit/cancelOrder', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1ConvertLimitCancelOrderQuery,
    response: {
      200: SapiModel.postSapiV1ConvertLimitCancelOrderResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Convert'],
      summary: 'Cancel limit order (USER_DATA)',
      description: 'Enable users to cancel a limit order\n\nWeight(UID): 200',
      operationId: 'postSapiV1ConvertLimitCancelOrder',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/convert/limit/queryOpenOrders', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1ConvertLimitQueryOpenOrdersQuery,
    response: {
      200: SapiModel.getSapiV1ConvertLimitQueryOpenOrdersResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Convert'],
      summary: 'Query limit open orders (USER_DATA)',
      description: 'Enable users to query for all existing limit orders\n\nWeight(UID): 3000',
      operationId: 'getSapiV1ConvertLimitQueryOpenOrders',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/convert/tradeFlow', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1ConvertTradeFlowQuery,
    response: { 200: SapiModel.getSapiV1ConvertTradeFlowResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Convert'],
      summary: 'Get Convert Trade History (USER_DATA)',
      description:
        '- The max interval between startTime and endTime is 30 days.\n\nWeight(UID): 3000',
      operationId: 'getSapiV1ConvertTradeFlow',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/rebate/taxQuery', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1RebateTaxQueryQuery,
    response: { 200: SapiModel.getSapiV1RebateTaxQueryResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Rebate'],
      summary: 'Get Spot Rebate History Records (USER_DATA)',
      description:
        "- The max interval between startTime and endTime is 90 days.\n- If startTime and endTime are not sent, the recent 7 days' data will be returned.\n- The earliest startTime is supported on June 10, 2020\n\nWeight(UID): 3000",
      operationId: 'getSapiV1RebateTaxQuery',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/nft/history/transactions', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1NftHistoryTransactionsQuery,
    response: {
      200: SapiModel.getSapiV1NftHistoryTransactionsResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['NFT'],
      summary: 'Get NFT Transaction History (USER_DATA)',
      description:
        "- The max interval between startTime and endTime is 90 days.\n- If startTime and endTime are not sent, the recent 7 days' data will be returned.\n\nWeight(UID): 3000",
      operationId: 'getSapiV1NftHistoryTransactions',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/nft/history/deposit', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1NftHistoryDepositQuery,
    response: { 200: SapiModel.getSapiV1NftHistoryDepositResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['NFT'],
      summary: 'Get NFT Deposit History(USER_DATA)',
      description:
        "- The max interval between startTime and endTime is 90 days.\n- If startTime and endTime are not sent, the recent 7 days' data will be returned.\n\nWeight(UID): 3000",
      operationId: 'getSapiV1NftHistoryDeposit',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/nft/history/withdraw', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1NftHistoryWithdrawQuery,
    response: { 200: SapiModel.getSapiV1NftHistoryWithdrawResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['NFT'],
      summary: 'Get NFT Withdraw History (USER_DATA)',
      description:
        "- The max interval between startTime and endTime is 90 days.\n- If startTime and endTime are not sent, the recent 7 days' data will be returned.\n\nWeight(UID): 3000",
      operationId: 'getSapiV1NftHistoryWithdraw',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/nft/user/getAsset', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1NftUserGetAssetQuery,
    response: { 200: SapiModel.getSapiV1NftUserGetAssetResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['NFT'],
      summary: 'Get NFT Asset (USER_DATA)',
      description: 'Weight(UID): 3000',
      operationId: 'getSapiV1NftUserGetAsset',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/giftcard/createCode', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1GiftcardCreateCodeQuery,
    response: {
      200: SapiModel.postSapiV1GiftcardCreateCodeResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Gift Card'],
      summary: 'Create a Binance Code (USER_DATA)',
      description:
        'This API is for creating a Binance Code. To get started with, please make sure:\n\n- You have a Binance account\n- You have passed kyc\n- You have a sufficient balance in your Binance funding wallet\n- You need Enable Withdrawals for the API Key which requests this endpoint.\n\nDaily creation volume: 2 BTC / 24H Daily creation times: 200 Codes / 24H\n\nWeight(IP): 1',
      operationId: 'postSapiV1GiftcardCreateCode',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/giftcard/redeemCode', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1GiftcardRedeemCodeQuery,
    response: {
      200: SapiModel.postSapiV1GiftcardRedeemCodeResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Gift Card'],
      summary: 'Redeem a Binance Code (USER_DATA)',
      description:
        'This API is for redeeming the Binance Code. Once redeemed, the coins will be deposited in your funding wallet.\n\nPlease note that if you enter the wrong code 5 times within 24 hours, you will no longer be able to redeem any Binance Code that day.\n\nWeight(IP): 1',
      operationId: 'postSapiV1GiftcardRedeemCode',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/giftcard/verify', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1GiftcardVerifyQuery,
    response: { 200: SapiModel.getSapiV1GiftcardVerifyResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Gift Card'],
      summary: 'Verify a Binance Code (USER_DATA)',
      description:
        'This API is for verifying whether the Binance Code is valid or not by entering Binance Code or reference number.\n\nPlease note that if you enter the wrong binance code 5 times within an hour, you will no longer be able to verify any binance code for that hour.\n\nWeight(IP): 1',
      operationId: 'getSapiV1GiftcardVerify',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/giftcard/cryptography/rsa-public-key', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1GiftcardCryptographyRsaPublicKeyQuery,
    response: {
      200: SapiModel.getSapiV1GiftcardCryptographyRsaPublicKeyResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Gift Card'],
      summary: 'Fetch RSA Public Key (USER_DATA)',
      description:
        'This API is for fetching the RSA Public Key.\nThis RSA Public key will be used to encrypt the card code.\nPlease note that the RSA Public key fetched is valid only for the current day.\n\nWeight(IP): 1',
      operationId: 'getSapiV1GiftcardCryptographyRsaPublicKey',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/giftcard/buyCode', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1GiftcardBuyCodeQuery,
    response: { 200: SapiModel.postSapiV1GiftcardBuyCodeResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Gift Card'],
      summary: 'Buy a Binance Code (TRADE)',
      description:
        'This API is for buying a fixed-value Binance Code, which means your Binance Code will be redeemable to a token that is different to the token that you are paying in. If the token you’re paying and the redeemable token are the same, please use the Create Binance Code endpoint.\nYou can use supported crypto currency or fiat token as baseToken to buy Binance Code that is redeemable to your chosen faceToken.\nOnce successfully purchased, the amount of baseToken would be deducted from your funding wallet.\n\nTo get started with, please make sure:\n- You have a Binance account\n- You have passed kyc\n- You have a sufficient balance in your Binance funding wallet\n- You need Enable Withdrawals for the API Key which requests this endpoint.\n\nDaily creation volume: 2 BTC / 24H Daily creation times: 200 Codes / 24H\n\nWeight(IP): 1',
      operationId: 'postSapiV1GiftcardBuyCode',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/giftcard/buyCode/token-limit', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1GiftcardBuyCodeTokenLimitQuery,
    response: {
      200: SapiModel.getSapiV1GiftcardBuyCodeTokenLimitResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Gift Card'],
      summary: 'Fetch Token Limit (USER_DATA)',
      description:
        "This API is to help you verify which tokens are available for you to purchase fixed-value gift cards as mentioned in section 2 and it's limitation.\n\nWeight(IP): 1",
      operationId: 'getSapiV1GiftcardBuyCodeTokenLimit',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/lending/auto-invest/target-asset/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1LendingAutoInvestTargetAssetListQuery,
    response: {
      200: SapiModel.getSapiV1LendingAutoInvestTargetAssetListResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Auto-Invest'],
      summary: 'Get target asset list (USER_DATA)',
      description: 'Weight(IP): 1',
      operationId: 'getSapiV1LendingAutoInvestTargetAssetList',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/lending/auto-invest/target-asset/roi/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1LendingAutoInvestTargetAssetRoiListQuery,
    response: {
      200: SapiModel.getSapiV1LendingAutoInvestTargetAssetRoiListResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Auto-Invest'],
      summary: 'Get target asset ROI data (USER_DATA)',
      description: 'ROI return list for target asset\n\nWeight(IP): 1',
      operationId: 'getSapiV1LendingAutoInvestTargetAssetRoiList',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/lending/auto-invest/all/asset', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1LendingAutoInvestAllAssetQuery,
    response: {
      200: SapiModel.getSapiV1LendingAutoInvestAllAssetResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Auto-Invest'],
      summary: 'Query all source asset and target asset (USER_DATA)',
      description: 'Query all source assets and target assets\n\nWeight(IP): 1',
      operationId: 'getSapiV1LendingAutoInvestAllAsset',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/lending/auto-invest/source-asset/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1LendingAutoInvestSourceAssetListQuery,
    response: {
      200: SapiModel.getSapiV1LendingAutoInvestSourceAssetListResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Auto-Invest'],
      summary: 'Query source asset list (USER_DATA)',
      description: 'Query Source Asset to be used for investment\n\nWeight(IP): 1',
      operationId: 'getSapiV1LendingAutoInvestSourceAssetList',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/lending/auto-invest/plan/add', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1LendingAutoInvestPlanAddQuery,
    response: {
      200: SapiModel.postSapiV1LendingAutoInvestPlanAddResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Auto-Invest'],
      summary: 'Investment plan creation (USER_DATA)',
      description: 'Post an investment plan creation\n\nWeight(IP): 1',
      operationId: 'postSapiV1LendingAutoInvestPlanAdd',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/lending/auto-invest/plan/edit', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1LendingAutoInvestPlanEditQuery,
    response: {
      200: SapiModel.postSapiV1LendingAutoInvestPlanEditResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Auto-Invest'],
      summary: 'Investment plan adjustment',
      description: 'Query Source Asset to be used for investment\n\nWeight(IP): 1',
      operationId: 'postSapiV1LendingAutoInvestPlanEdit',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/lending/auto-invest/plan/edit-status', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1LendingAutoInvestPlanEditStatusQuery,
    response: {
      200: SapiModel.postSapiV1LendingAutoInvestPlanEditStatusResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Auto-Invest'],
      summary: 'Change Plan Status',
      description: 'Change Plan Status\n\nWeight(IP): 1',
      operationId: 'postSapiV1LendingAutoInvestPlanEditStatus',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/lending/auto-invest/plan/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1LendingAutoInvestPlanListQuery,
    response: {
      200: SapiModel.getSapiV1LendingAutoInvestPlanListResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Auto-Invest'],
      summary: 'Get list of plans',
      description: 'Query plan lists\n\nWeight(IP): 1',
      operationId: 'getSapiV1LendingAutoInvestPlanList',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/lending/auto-invest/plan/id', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1LendingAutoInvestPlanIdQuery,
    response: {
      200: SapiModel.getSapiV1LendingAutoInvestPlanIdResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Auto-Invest'],
      summary: 'Query holding details of the plan',
      description: 'Query holding details of the plan\n\nWeight(IP): 1',
      operationId: 'getSapiV1LendingAutoInvestPlanId',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/lending/auto-invest/history/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1LendingAutoInvestHistoryListQuery,
    response: {
      200: SapiModel.getSapiV1LendingAutoInvestHistoryListResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Auto-Invest'],
      summary: 'Query subscription transaction history',
      description: 'Query subscription transaction history of a plan\n\nWeight(IP): 1',
      operationId: 'getSapiV1LendingAutoInvestHistoryList',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/lending/auto-invest/index/info', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1LendingAutoInvestIndexInfoQuery,
    response: {
      200: SapiModel.getSapiV1LendingAutoInvestIndexInfoResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Auto-Invest'],
      summary: 'Query Index Details(USER_DATA)',
      description: 'Query index details\n\nWeight(IP): 1',
      operationId: 'getSapiV1LendingAutoInvestIndexInfo',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/lending/auto-invest/index/user-summary', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1LendingAutoInvestIndexUserSummaryQuery,
    response: {
      200: SapiModel.getSapiV1LendingAutoInvestIndexUserSummaryResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Auto-Invest'],
      summary: 'Query Index Linked Plan Position Details(USER_DATA)',
      description: 'Details on users Index-Linked plan position details\n\nWeight(IP): 1',
      operationId: 'getSapiV1LendingAutoInvestIndexUserSummary',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/lending/auto-invest/one-off', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1LendingAutoInvestOneOffQuery,
    response: {
      200: SapiModel.postSapiV1LendingAutoInvestOneOffResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Auto-Invest'],
      summary: 'One Time Transaction(TRADE)',
      description: 'One time transaction\n\nWeight(IP): 1',
      operationId: 'postSapiV1LendingAutoInvestOneOff',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/lending/auto-invest/one-off/status', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1LendingAutoInvestOneOffStatusQuery,
    response: {
      200: SapiModel.getSapiV1LendingAutoInvestOneOffStatusResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Auto-Invest'],
      summary: 'Query One-Time Transaction Status (USER_DATA)',
      description: 'Transaction status for one-time transaction\n\nWeight(IP): 1',
      operationId: 'getSapiV1LendingAutoInvestOneOffStatus',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/lending/auto-invest/redeem', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1LendingAutoInvestRedeemQuery,
    response: {
      200: SapiModel.postSapiV1LendingAutoInvestRedeemResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Auto-Invest'],
      summary: 'Index Linked Plan Redemption (TRADE)',
      description: 'To redeem index-Linked plan holdings\n\nWeight(IP): 1',
      operationId: 'postSapiV1LendingAutoInvestRedeem',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/lending/auto-invest/redeem/history', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1LendingAutoInvestRedeemHistoryQuery,
    response: {
      200: SapiModel.getSapiV1LendingAutoInvestRedeemHistoryResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Auto-Invest'],
      summary: 'Index Linked Plan Redemption History (USER_DATA)',
      description:
        'Get the history of Index Linked Plan Redemption transactions\n\nMax 30 day difference between startTime and endTime\nIf no startTime and endTime, default to show past 30 day records\n\nWeight(IP): 1',
      operationId: 'getSapiV1LendingAutoInvestRedeemHistory',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/lending/auto-invest/rebalance/history', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1LendingAutoInvestRebalanceHistoryQuery,
    response: {
      200: SapiModel.getSapiV1LendingAutoInvestRebalanceHistoryResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Auto-Invest'],
      summary: 'Index Linked Plan Rebalance Details (USER_DATA)',
      description:
        'Get the history of Index Linked Plan Redemption transactions\n\nMax 30 day difference between startTime and endTime\nIf no startTime and endTime, default to show past 30 day records\n\nWeight(IP): 1',
      operationId: 'getSapiV1LendingAutoInvestRebalanceHistory',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v2/eth-staking/eth/stake', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV2EthStakingEthStakeQuery,
    response: {
      200: SapiModel.postSapiV2EthStakingEthStakeResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Staking'],
      summary: 'Subscribe ETH Staking V2(TRADE)',
      description:
        'Stake ETH to get WBETH\n\n- You need to open Enable Spot & Margin Trading permission for the API Key which requests this endpoint.\n\nWeight(IP): 150',
      operationId: 'postSapiV2EthStakingEthStake',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/eth-staking/eth/redeem', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1EthStakingEthRedeemQuery,
    response: {
      200: SapiModel.postSapiV1EthStakingEthRedeemResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Staking'],
      summary: 'Redeem ETH (TRADE)',
      description:
        'Redeem WBETH or BETH and get ETH\n\n- You need to open Enable Spot & Margin Trading permission for the API Key which requests this endpoint.\n\nWeight(IP): 150',
      operationId: 'postSapiV1EthStakingEthRedeem',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/eth-staking/eth/history/stakingHistory', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1EthStakingEthHistoryStakingHistoryQuery,
    response: {
      200: SapiModel.getSapiV1EthStakingEthHistoryStakingHistoryResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Staking'],
      summary: 'Get ETH staking history (USER_DATA)',
      description:
        "- The time between startTime and endTime cannot be longer than 3 months.\n- If startTime and endTime are both not sent, then the last 30 days' data will be returned.\n- If startTime is sent but endTime is not sent, the next 30 days' data beginning from startTime will be returned.\n- If endTime is sent but startTime is not sent, the 30 days' data before endTime will be returned.\n\nWeight(IP): 150",
      operationId: 'getSapiV1EthStakingEthHistoryStakingHistory',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/eth-staking/eth/history/redemptionHistory', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1EthStakingEthHistoryRedemptionHistoryQuery,
    response: {
      200: SapiModel.getSapiV1EthStakingEthHistoryRedemptionHistoryResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Staking'],
      summary: 'Get ETH redemption history (USER_DATA)',
      description:
        "- The time between startTime and endTime cannot be longer than 3 months.\n- If startTime and endTime are both not sent, then the last 30 days' data will be returned.\n- If startTime is sent but endTime is not sent, the next 30 days' data beginning from startTime will be returned.\n- If endTime is sent but startTime is not sent, the 30 days' data before endTime will be returned.\n\nWeight(IP): 150",
      operationId: 'getSapiV1EthStakingEthHistoryRedemptionHistory',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/eth-staking/eth/history/rewardsHistory', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1EthStakingEthHistoryRewardsHistoryQuery,
    response: {
      200: SapiModel.getSapiV1EthStakingEthHistoryRewardsHistoryResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Staking'],
      summary: 'Get BETH rewards distribution history(USER_DATA)',
      description:
        "- The time between startTime and endTime cannot be longer than 3 months.\n- If startTime and endTime are both not sent, then the last 30 days' data will be returned.\n- If startTime is sent but endTime is not sent, the next 30 days' data beginning from startTime will be returned.\n- If endTime is sent but startTime is not sent, the 30 days' data before endTime will be returned.\n\nWeight(IP): 150",
      operationId: 'getSapiV1EthStakingEthHistoryRewardsHistory',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/eth-staking/eth/quota', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1EthStakingEthQuotaQuery,
    response: { 200: SapiModel.getSapiV1EthStakingEthQuotaResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Staking'],
      summary: 'Get current ETH staking quota (USER_DATA)',
      description: 'Weight(IP): 150',
      operationId: 'getSapiV1EthStakingEthQuota',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/eth-staking/eth/history/rateHistory', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1EthStakingEthHistoryRateHistoryQuery,
    response: {
      200: SapiModel.getSapiV1EthStakingEthHistoryRateHistoryResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Staking'],
      summary: 'Get WBETH Rate History (USER_DATA)',
      description:
        "- The time between startTime and endTime cannot be longer than 3 months.\n- If startTime and endTime are both not sent, then the last 30 days' data will be returned.\n- If startTime is sent but endTime is not sent, the next 30 days' data beginning from startTime will be returned.\n- If endTime is sent but startTime is not sent, the 30 days' data before endTime will be returned.\n\nWeight(IP): 150",
      operationId: 'getSapiV1EthStakingEthHistoryRateHistory',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v2/eth-staking/account', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV2EthStakingAccountQuery,
    response: { 200: SapiModel.getSapiV2EthStakingAccountResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Staking'],
      summary: 'ETH Staking account V2(USER_DATA)',
      description: 'Weight(IP): 150',
      operationId: 'getSapiV2EthStakingAccount',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/eth-staking/wbeth/wrap', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1EthStakingWbethWrapQuery,
    response: {
      200: SapiModel.postSapiV1EthStakingWbethWrapResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Staking'],
      summary: 'Wrap BETH(TRADE)',
      description:
        '- You need to open Enable Spot & Margin Trading permission for the API Key which requests this endpoint.\n\nWeight(IP): 150',
      operationId: 'postSapiV1EthStakingWbethWrap',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/eth-staking/wbeth/history/wrapHistory', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1EthStakingWbethHistoryWrapHistoryQuery,
    response: {
      200: SapiModel.getSapiV1EthStakingWbethHistoryWrapHistoryResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Staking'],
      summary: 'Get WBETH wrap history (USER_DATA)',
      description:
        "- The time between startTime and endTime cannot be longer than 3 months.\n- If startTime and endTime are both not sent, then the last 30 days' data will be returned.\n- If startTime is sent but endTime is not sent, the next 30 days' data beginning from startTime will be returned.\n- If endTime is sent but startTime is not sent, the 30 days' data before endTime will be returned.\n\nWeight(IP): 150",
      operationId: 'getSapiV1EthStakingWbethHistoryWrapHistory',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/eth-staking/wbeth/history/unwrapHistory', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1EthStakingWbethHistoryUnwrapHistoryQuery,
    response: {
      200: SapiModel.getSapiV1EthStakingWbethHistoryUnwrapHistoryResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Staking'],
      summary: 'Get WBETH unwrap history (USER_DATA)',
      description:
        "- The time between startTime and endTime cannot be longer than 3 months.\n- If startTime and endTime are both not sent, then the last 30 days' data will be returned.\n- If startTime is sent but endTime is not sent, the next 30 days' data beginning from startTime will be returned.\n- If endTime is sent but startTime is not sent, the 30 days' data before endTime will be returned.\n\nWeight(IP): 150",
      operationId: 'getSapiV1EthStakingWbethHistoryUnwrapHistory',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/eth-staking/eth/history/wbethRewardsHistory', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1EthStakingEthHistoryWbethRewardsHistoryQuery,
    response: {
      200: SapiModel.getSapiV1EthStakingEthHistoryWbethRewardsHistoryResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Staking'],
      summary: 'Get WBETH rewards history(USER_DATA)',
      description:
        "- The time between startTime and endTime cannot be longer than 3 months.\n- If startTime and endTime are both not sent, then the last 30 days' data will be returned.\n- If startTime is sent but endTime is not sent, the next 30 days' data beginning from startTime will be returned.\n- If endTime is sent but startTime is not sent, the 30 days' data before endTime will be returned.\n\nWeight(IP): 150",
      operationId: 'getSapiV1EthStakingEthHistoryWbethRewardsHistory',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/copyTrading/futures/userStatus', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1CopyTradingFuturesUserStatusQuery,
    response: {
      200: SapiModel.getSapiV1CopyTradingFuturesUserStatusResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Copy Trading'],
      summary: 'Get Futures Lead Trader Status(TRADE)',
      description: 'Get Futures Lead Trader Status\n\nWeight(UID): 20',
      operationId: 'getSapiV1CopyTradingFuturesUserStatus',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/copyTrading/futures/leadSymbol', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1CopyTradingFuturesLeadSymbolQuery,
    response: {
      200: SapiModel.getSapiV1CopyTradingFuturesLeadSymbolResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Copy Trading'],
      summary: 'Get Futures Lead Trading Symbol Whitelist(USER_DATA)',
      description: 'Get Futures Lead Trading Symbol Whitelist\n\nWeight(IP): 20',
      operationId: 'getSapiV1CopyTradingFuturesLeadSymbol',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/simple-earn/flexible/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1SimpleEarnFlexibleListQuery,
    response: {
      200: SapiModel.getSapiV1SimpleEarnFlexibleListResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Simple Earn'],
      summary: 'Get Simple Earn Flexible Product List (USER_DATA)',
      description: 'Get available Simple Earn flexible product list\n\nWeight(IP): 150',
      operationId: 'getSapiV1SimpleEarnFlexibleList',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/simple-earn/locked/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1SimpleEarnLockedListQuery,
    response: {
      200: SapiModel.getSapiV1SimpleEarnLockedListResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Simple Earn'],
      summary: 'Get Simple Earn Locked Product List (USER_DATA)',
      description: 'Weight(IP): 150',
      operationId: 'getSapiV1SimpleEarnLockedList',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/simple-earn/flexible/subscribe', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1SimpleEarnFlexibleSubscribeQuery,
    response: {
      200: SapiModel.postSapiV1SimpleEarnFlexibleSubscribeResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Simple Earn'],
      summary: 'Subscribe Flexible Product (TRADE)',
      description: 'Weight(IP): 1\n\nRate Limit: 1/3s per account',
      operationId: 'postSapiV1SimpleEarnFlexibleSubscribe',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/simple-earn/locked/subscribe', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1SimpleEarnLockedSubscribeQuery,
    response: {
      200: SapiModel.postSapiV1SimpleEarnLockedSubscribeResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Simple Earn'],
      summary: 'Subscribe Locked Product (TRADE)',
      description: 'Weight(IP): 1\n\nRate Limit: 1/3s per account',
      operationId: 'postSapiV1SimpleEarnLockedSubscribe',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/simple-earn/flexible/redeem', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1SimpleEarnFlexibleRedeemQuery,
    response: {
      200: SapiModel.postSapiV1SimpleEarnFlexibleRedeemResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Simple Earn'],
      summary: 'Redeem Flexible Product (TRADE)',
      description: 'Weight(IP): 1\n\nRate Limit: 1/3s per account',
      operationId: 'postSapiV1SimpleEarnFlexibleRedeem',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/simple-earn/locked/redeem', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1SimpleEarnLockedRedeemQuery,
    response: {
      200: SapiModel.postSapiV1SimpleEarnLockedRedeemResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Simple Earn'],
      summary: 'Redeem Locked Product (TRADE)',
      description: 'Weight(IP): 1\n\nRate Limit: 1/3s per account',
      operationId: 'postSapiV1SimpleEarnLockedRedeem',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/simple-earn/flexible/position', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1SimpleEarnFlexiblePositionQuery,
    response: {
      200: SapiModel.getSapiV1SimpleEarnFlexiblePositionResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Simple Earn'],
      summary: 'Get Flexible Product Position (USER_DATA)',
      description: 'Weight(IP): 150',
      operationId: 'getSapiV1SimpleEarnFlexiblePosition',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/simple-earn/locked/position', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1SimpleEarnLockedPositionQuery,
    response: {
      200: SapiModel.getSapiV1SimpleEarnLockedPositionResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Simple Earn'],
      summary: 'Get Locked Product Position (USER_DATA)',
      description: 'Weight(IP): 150',
      operationId: 'getSapiV1SimpleEarnLockedPosition',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/simple-earn/account', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1SimpleEarnAccountQuery,
    response: { 200: SapiModel.getSapiV1SimpleEarnAccountResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Simple Earn'],
      summary: 'Simple Account (USER_DATA)',
      description: 'Weight(IP): 150',
      operationId: 'getSapiV1SimpleEarnAccount',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/simple-earn/flexible/history/subscriptionRecord', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1SimpleEarnFlexibleHistorySubscriptionRecordQuery,
    response: {
      200: SapiModel.getSapiV1SimpleEarnFlexibleHistorySubscriptionRecordResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Simple Earn'],
      summary: 'Get Flexible Subscription Record (USER_DATA)',
      description: 'Weight(IP): 150',
      operationId: 'getSapiV1SimpleEarnFlexibleHistorySubscriptionRecord',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/simple-earn/locked/history/subscriptionRecord', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1SimpleEarnLockedHistorySubscriptionRecordQuery,
    response: {
      200: SapiModel.getSapiV1SimpleEarnLockedHistorySubscriptionRecordResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Simple Earn'],
      summary: 'Get Locked Subscription Record (USER_DATA)',
      description: 'Weight(IP): 150',
      operationId: 'getSapiV1SimpleEarnLockedHistorySubscriptionRecord',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/simple-earn/flexible/history/redemptionRecord', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1SimpleEarnFlexibleHistoryRedemptionRecordQuery,
    response: {
      200: SapiModel.getSapiV1SimpleEarnFlexibleHistoryRedemptionRecordResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Simple Earn'],
      summary: 'Get Flexible Redemption Record (USER_DATA)',
      description: 'Weight(IP): 150',
      operationId: 'getSapiV1SimpleEarnFlexibleHistoryRedemptionRecord',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/simple-earn/locked/history/redemptionRecord', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1SimpleEarnLockedHistoryRedemptionRecordQuery,
    response: {
      200: SapiModel.getSapiV1SimpleEarnLockedHistoryRedemptionRecordResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Simple Earn'],
      summary: 'Get Locked Redemption Record (USER_DATA)',
      description: 'Weight(IP): 150',
      operationId: 'getSapiV1SimpleEarnLockedHistoryRedemptionRecord',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/simple-earn/flexible/history/rewardsRecord', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1SimpleEarnFlexibleHistoryRewardsRecordQuery,
    response: {
      200: SapiModel.getSapiV1SimpleEarnFlexibleHistoryRewardsRecordResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Simple Earn'],
      summary: 'Get Flexible Rewards History (USER_DATA)',
      description: 'Weight(IP): 150',
      operationId: 'getSapiV1SimpleEarnFlexibleHistoryRewardsRecord',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/simple-earn/locked/history/rewardsRecord', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1SimpleEarnLockedHistoryRewardsRecordQuery,
    response: {
      200: SapiModel.getSapiV1SimpleEarnLockedHistoryRewardsRecordResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Simple Earn'],
      summary: 'Get Locked Rewards History (USER_DATA)',
      description: 'Weight(IP): 150',
      operationId: 'getSapiV1SimpleEarnLockedHistoryRewardsRecord',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/simple-earn/flexible/setAutoSubscribe', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1SimpleEarnFlexibleSetAutoSubscribeQuery,
    response: {
      200: SapiModel.postSapiV1SimpleEarnFlexibleSetAutoSubscribeResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Simple Earn'],
      summary: 'Set Flexible Auto Subscribe (USER_DATA)',
      description: 'Weight(IP): 150',
      operationId: 'postSapiV1SimpleEarnFlexibleSetAutoSubscribe',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/simple-earn/locked/setAutoSubscribe', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1SimpleEarnLockedSetAutoSubscribeQuery,
    response: {
      200: SapiModel.postSapiV1SimpleEarnLockedSetAutoSubscribeResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Simple Earn'],
      summary: 'Set Locked Auto Subscribe (USER_DATA)',
      description: 'Weight(IP): 150',
      operationId: 'postSapiV1SimpleEarnLockedSetAutoSubscribe',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/simple-earn/flexible/personalLeftQuota', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1SimpleEarnFlexiblePersonalLeftQuotaQuery,
    response: {
      200: SapiModel.getSapiV1SimpleEarnFlexiblePersonalLeftQuotaResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Simple Earn'],
      summary: 'Get Flexible Personal Left Quota (USER_DATA)',
      description: 'Weight(IP): 150',
      operationId: 'getSapiV1SimpleEarnFlexiblePersonalLeftQuota',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/simple-earn/locked/personalLeftQuota', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1SimpleEarnLockedPersonalLeftQuotaQuery,
    response: {
      200: SapiModel.getSapiV1SimpleEarnLockedPersonalLeftQuotaResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Simple Earn'],
      summary: 'Get Locked Personal Left Quota (USER_DATA)',
      description: 'Weight(IP): 150',
      operationId: 'getSapiV1SimpleEarnLockedPersonalLeftQuota',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/simple-earn/flexible/subscriptionPreview', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1SimpleEarnFlexibleSubscriptionPreviewQuery,
    response: {
      200: SapiModel.getSapiV1SimpleEarnFlexibleSubscriptionPreviewResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Simple Earn'],
      summary: 'Get Flexible Subscription Preview (USER_DATA)',
      description: 'Weight(IP): 150',
      operationId: 'getSapiV1SimpleEarnFlexibleSubscriptionPreview',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/simple-earn/locked/subscriptionPreview', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1SimpleEarnLockedSubscriptionPreviewQuery,
    response: {
      200: SapiModel.getSapiV1SimpleEarnLockedSubscriptionPreviewResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Simple Earn'],
      summary: 'Get Locked Subscription Preview (USER_DATA)',
      description: 'Weight(IP): 150',
      operationId: 'getSapiV1SimpleEarnLockedSubscriptionPreview',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/simple-earn/locked/setRedeemOption', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1SimpleEarnLockedSetRedeemOptionQuery,
    response: {
      200: SapiModel.getSapiV1SimpleEarnLockedSetRedeemOptionResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Simple Earn'],
      summary: 'Set Locked Product Redeem Option(USER_DATA)',
      description: 'Set redeem option for Locked product\n\nWeight(IP): 50',
      operationId: 'getSapiV1SimpleEarnLockedSetRedeemOption',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/simple-earn/flexible/history/rateHistory', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1SimpleEarnFlexibleHistoryRateHistoryQuery,
    response: {
      200: SapiModel.getSapiV1SimpleEarnFlexibleHistoryRateHistoryResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Simple Earn'],
      summary: 'Get Rate History (USER_DATA)',
      description: 'Weight(IP): 150',
      operationId: 'getSapiV1SimpleEarnFlexibleHistoryRateHistory',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/simple-earn/flexible/history/collateralRecord', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1SimpleEarnFlexibleHistoryCollateralRecordQuery,
    response: {
      200: SapiModel.getSapiV1SimpleEarnFlexibleHistoryCollateralRecordResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Simple Earn'],
      summary: 'Get Collateral Record (USER_DATA)',
      description: 'Weight(IP): 150',
      operationId: 'getSapiV1SimpleEarnFlexibleHistoryCollateralRecord',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/dci/product/list', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1DciProductListQuery,
    response: { 200: SapiModel.getSapiV1DciProductListResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Dual Investment'],
      summary: 'Get Dual Investment product list(USER_DATA)',
      description: 'Get Dual Investment product list\n\nWeight(IP): 1',
      operationId: 'getSapiV1DciProductList',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/dci/product/subscribe', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1DciProductSubscribeQuery,
    response: {
      200: SapiModel.postSapiV1DciProductSubscribeResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Dual Investment'],
      summary: 'Subscribe Dual Investment products(USER_DATA)',
      description:
        'Subscribe Dual Investment products\n\n- `Products are not available.` means that the APR changes to lower value, or the orders are not available.\n- `Failed` is a system or network errors.\n\nWeight(IP): 1',
      operationId: 'postSapiV1DciProductSubscribe',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/dci/product/positions', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1DciProductPositionsQuery,
    response: {
      200: SapiModel.getSapiV1DciProductPositionsResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Dual Investment'],
      summary: 'Get Dual Investment positions(USER_DATA)',
      description: 'Get Dual Investment positions (batch)\n\nWeight(IP): 1',
      operationId: 'getSapiV1DciProductPositions',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/sapi/v1/dci/product/accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.getSapiV1DciProductAccountsQuery,
    response: { 200: SapiModel.getSapiV1DciProductAccountsResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Dual Investment'],
      summary: 'Check Dual Investment accounts(USER_DATA)',
      description: 'Check Dual Investment accounts\n\nWeight(IP): 1',
      operationId: 'getSapiV1DciProductAccounts',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/sapi/v1/dci/product/auto_compound/edit-status', ({ query }) => { throw new Error('Not implemented') }, {
    query: SapiModel.postSapiV1DciProductAuto_compoundEditStatusQuery,
    response: {
      200: SapiModel.postSapiV1DciProductAuto_compoundEditStatusResponse200,
      400: 'Error',
      401: 'Error',
    },
    detail: {
      tags: ['Dual Investment'],
      summary: 'Change Auto-Compound status(USER_DATA)',
      description:
        'Change Auto-Compound status\n\n- 15:31 ~ 16:00 UTC+8 This function is disabled\n\nWeight(IP): 1\n\nRate Limit: Maximum 1 time/s per account',
      operationId: 'postSapiV1DciProductAuto_compoundEditStatus',
      security: [{ ApiKeyAuth: [] }],
    },
  })
