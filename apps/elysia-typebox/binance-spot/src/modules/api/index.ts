import { Elysia } from 'elysia'
import {
  AccountSchema,
  AggTradeSchema,
  BookTickerSchema,
  BookTickerListSchema,
  DayTickerSchema,
  DayTickerListSchema,
  ErrorSchema,
  MyTradeSchema,
  OcoOrderSchema,
  OrderSchema,
  OrderDetailsSchema,
  OrderResponseAckSchema,
  OrderResponseFullSchema,
  OrderResponseResultSchema,
  PriceTickerSchema,
  PriceTickerListSchema,
  TickerSchema,
  TickerListSchema,
  TradeSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    Account: AccountSchema,
    AggTrade: AggTradeSchema,
    BookTicker: BookTickerSchema,
    BookTickerList: BookTickerListSchema,
    DayTicker: DayTickerSchema,
    DayTickerList: DayTickerListSchema,
    Error: ErrorSchema,
    MyTrade: MyTradeSchema,
    OcoOrder: OcoOrderSchema,
    Order: OrderSchema,
    OrderDetails: OrderDetailsSchema,
    OrderResponseAck: OrderResponseAckSchema,
    OrderResponseFull: OrderResponseFullSchema,
    OrderResponseResult: OrderResponseResultSchema,
    PriceTicker: PriceTickerSchema,
    PriceTickerList: PriceTickerListSchema,
    Ticker: TickerSchema,
    TickerList: TickerListSchema,
    Trade: TradeSchema,
  })
  .get('/api/v3/ping', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3PingResponse200 },
    detail: {
      tags: ['Market'],
      summary: 'Test Connectivity',
      description: 'Test connectivity to the Rest API.\n\nWeight(IP): 1',
      operationId: 'getApiV3Ping',
    },
  })
  .get('/api/v3/time', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiV3TimeResponse200 },
    detail: {
      tags: ['Market'],
      summary: 'Check Server Time',
      description:
        'Test connectivity to the Rest API and get the current server time.\n\nWeight(IP): 1',
      operationId: 'getApiV3Time',
    },
  })
  .get('/api/v3/exchangeInfo', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3ExchangeInfoQuery,
    response: { 200: ApiModel.getApiV3ExchangeInfoResponse200, 400: 'Error' },
    detail: {
      tags: ['Market'],
      summary: 'Exchange Information',
      description:
        'Current exchange trading rules and symbol information\n\n- If any symbol provided in either symbol or symbols do not exist, the endpoint will throw an error.\n- All parameters are optional.\n- permissions can support single or multiple values (e.g. SPOT, ["MARGIN","LEVERAGED"])\n- If permissions parameter not provided, the default values will be ["SPOT","MARGIN","LEVERAGED"].\n  - To display all permissions you need to specify them explicitly. (e.g. SPOT, MARGIN,...)\n\nExamples of Symbol Permissions Interpretation from the Response:\n- [["A","B"]] means you may place an order if your account has either permission "A" or permission "B".\n- [["A"],["B"]] means you can place an order if your account has permission "A" and permission "B".\n- [["A"],["B","C"]] means you can place an order if your account has permission "A" and permission "B" or permission "C". (Inclusive or is applied here, not exclusive or, so your account may have both permission "B" and permission "C".)\n\nWeight(IP): 10',
      operationId: 'getApiV3ExchangeInfo',
    },
  })
  .get('/api/v3/depth', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3DepthQuery,
    response: { 200: ApiModel.getApiV3DepthResponse200, 400: 'Error' },
    detail: {
      tags: ['Market'],
      summary: 'Order Book',
      description:
        '| Limit               | Weight(IP)  |\n|---------------------|-------------|\n| 1-100               | 5           |\n| 101-500             | 25          |\n| 501-1000            | 50          |\n| 1001-5000           | 250         |',
      operationId: 'getApiV3Depth',
    },
  })
  .get('/api/v3/trades', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3TradesQuery,
    response: { 200: ApiModel.getApiV3TradesResponse200, 400: 'Error' },
    detail: {
      tags: ['Market'],
      summary: 'Recent Trades List',
      description: 'Get recent trades.\n\nWeight(IP): 10',
      operationId: 'getApiV3Trades',
    },
  })
  .get('/api/v3/historicalTrades', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3HistoricalTradesQuery,
    response: { 200: ApiModel.getApiV3HistoricalTradesResponse200 },
    detail: {
      tags: ['Market'],
      summary: 'Old Trade Lookup',
      description: 'Get older market trades.\n\nWeight(IP): 10',
      operationId: 'getApiV3HistoricalTrades',
    },
  })
  .get('/api/v3/aggTrades', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3AggTradesQuery,
    response: { 200: ApiModel.getApiV3AggTradesResponse200, 400: 'Error' },
    detail: {
      tags: ['Market'],
      summary: 'Compressed/Aggregate Trades List',
      description:
        "Get compressed, aggregate trades. Trades that fill at the time, from the same order, with the same price will have the quantity aggregated.\n- If `fromId`, `startTime`, and `endTime` are not sent, the most recent aggregate trades will be returned.\n- Note that if a trade has the following values, this was a duplicate aggregate trade and marked as invalid:\n\n  p = '0' // price\n\n  q = '0' // qty\n\n  f = -1 // ﬁrst_trade_id\n\n  l = -1 // last_trade_id\n\nWeight(IP): 2",
      operationId: 'getApiV3AggTrades',
    },
  })
  .get('/api/v3/klines', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3KlinesQuery,
    response: { 200: ApiModel.getApiV3KlinesResponse200, 400: 'Error' },
    detail: {
      tags: ['Market'],
      summary: 'Kline/Candlestick Data',
      description:
        'Kline/candlestick bars for a symbol.\nKlines are uniquely identified by their open time.\n\n- If `startTime` and `endTime` are not sent, the most recent klines are returned.\n\nWeight(IP): 2',
      operationId: 'getApiV3Klines',
    },
  })
  .get('/api/v3/uiKlines', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3UiKlinesQuery,
    response: { 200: ApiModel.getApiV3UiKlinesResponse200, 400: 'Error' },
    detail: {
      tags: ['Market'],
      summary: 'UIKlines',
      description:
        'The request is similar to klines having the same parameters and response.\n\nuiKlines return modified kline data, optimized for presentation of candlestick charts.\n\nWeight(IP): 2',
      operationId: 'getApiV3UiKlines',
    },
  })
  .get('/api/v3/avgPrice', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3AvgPriceQuery,
    response: { 200: ApiModel.getApiV3AvgPriceResponse200, 400: 'Error' },
    detail: {
      tags: ['Market'],
      summary: 'Current Average Price',
      description: 'Current average price for a symbol.\n\nWeight(IP): 2',
      operationId: 'getApiV3AvgPrice',
    },
  })
  .get('/api/v3/ticker/24hr', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3Ticker24hrQuery,
    response: { 200: ApiModel.getApiV3Ticker24hrResponse200, 400: 'Error' },
    detail: {
      tags: ['Market'],
      summary: '24hr Ticker Price Change Statistics',
      description:
        '24 hour rolling window price change statistics. Careful when accessing this with no symbol.\n\n- If the symbol is not sent, tickers for all symbols will be returned in an array.\n\nWeight(IP):\n- `2` for a single symbol;\n- `80` when the symbol parameter is omitted;',
      operationId: 'getApiV3Ticker24hr',
    },
  })
  .get('/api/v3/ticker/tradingDay', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3TickerTradingDayQuery,
    response: { 200: ApiModel.getApiV3TickerTradingDayResponse200, 400: 'Error' },
    detail: {
      tags: ['Market'],
      summary: 'Trading Day Ticker',
      description:
        'Price change statistics for a trading day.\n\nNotes:\n- Supported values for timeZone:\n  - Hours and minutes (e.g. -1:00, 05:45)\n  - Only hours (e.g. 0, 8, 4)\n\nWeight:\n- `4` for each requested symbol.\n- The weight for this request will cap at `200` once the number of symbols in the request is more than `50`.',
      operationId: 'getApiV3TickerTradingDay',
    },
  })
  .get('/api/v3/ticker/price', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3TickerPriceQuery,
    response: { 200: ApiModel.getApiV3TickerPriceResponse200, 400: 'Error' },
    detail: {
      tags: ['Market'],
      summary: 'Symbol Price Ticker',
      description:
        'Latest price for a symbol or symbols.\n\n- If the symbol is not sent, prices for all symbols will be returned in an array.\n\nWeight(IP):\n- `2` for a single symbol;\n- `4` when the symbol parameter is omitted;',
      operationId: 'getApiV3TickerPrice',
    },
  })
  .get('/api/v3/ticker/bookTicker', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3TickerBookTickerQuery,
    response: { 200: ApiModel.getApiV3TickerBookTickerResponse200, 400: 'Error' },
    detail: {
      tags: ['Market'],
      summary: 'Symbol Order Book Ticker',
      description:
        'Best price/qty on the order book for a symbol or symbols.\n\n- If the symbol is not sent, bookTickers for all symbols will be returned in an array.\n\nWeight(IP):\n- `2` for a single symbol;\n- `4` when the symbol parameter is omitted;',
      operationId: 'getApiV3TickerBookTicker',
    },
  })
  .get('/api/v3/ticker', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3TickerQuery,
    response: { 200: ApiModel.getApiV3TickerResponse200, 400: 'Error' },
    detail: {
      tags: ['Market'],
      summary: 'Rolling window price change statistics',
      description:
        'The window used to compute statistics is typically slightly wider than requested windowSize.\n\nopenTime for /api/v3/ticker always starts on a minute, while the closeTime is the current time of the request. As such, the effective window might be up to 1 minute wider than requested.\n\nE.g. If the closeTime is 1641287867099 (January 04, 2022 09:17:47:099 UTC) , and the windowSize is 1d. the openTime will be: 1641201420000 (January 3, 2022, 09:17:00 UTC)\n\nWeight(IP): 4 for each requested symbol regardless of windowSize.\n\nThe weight for this request will cap at 200 once the number of symbols in the request is more than 50.',
      operationId: 'getApiV3Ticker',
    },
  })
  .post('/api/v3/order/test', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV3OrderTestQuery,
    response: { 200: ApiModel.postApiV3OrderTestResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Trade'],
      summary: 'Test New Order (TRADE)',
      description:
        'Test new order creation and signature/recvWindow long.\nCreates and validates a new order but does not send it into the matching engine.\n\nWeight(IP):\n  - Without computeCommissionRates: `1`\n  - With computeCommissionRates: `20`',
      operationId: 'postApiV3OrderTest',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/api/v3/order', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3OrderQuery,
    response: { 200: 'OrderDetails', 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Trade'],
      summary: 'Query Order (USER_DATA)',
      description:
        "Check an order's status.\n\n- Either `orderId` or `origClientOrderId` must be sent.\n- For some historical orders `cummulativeQuoteQty` will be < 0, meaning the data is not available at this time.\n\nWeight(IP): 4",
      operationId: 'getApiV3Order',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/api/v3/order', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV3OrderQuery,
    response: { 200: ApiModel.postApiV3OrderResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Trade'],
      summary: 'New Order (TRADE)',
      description:
        'Send in a new order.\n\n- `LIMIT_MAKER` are `LIMIT` orders that will be rejected if they would immediately match and trade as a taker.\n- `STOP_LOSS` and `TAKE_PROFIT` will execute a `MARKET` order when the `stopPrice` is reached.\n- Any `LIMIT` or `LIMIT_MAKER` type order can be made an iceberg order by sending an `icebergQty`.\n- Any order with an `icebergQty` MUST have `timeInForce` set to `GTC`.\n- `MARKET` orders using `quantity` specifies how much a user wants to buy or sell based on the market price.\n- `MARKET` orders using `quoteOrderQty` specifies the amount the user wants to spend (when buying) or receive (when selling) of the quote asset; the correct quantity will be determined based on the market liquidity and `quoteOrderQty`.\n- `MARKET` orders using `quoteOrderQty` will not break `LOT_SIZE` filter rules; the order will execute a quantity that will have the notional value as close as possible to `quoteOrderQty`.\n- same `newClientOrderId` can be accepted only when the previous one is filled, otherwise the order will be rejected.\n\nTrigger order price rules against market price for both `MARKET` and `LIMIT` versions:\n\n- Price above market price: `STOP_LOSS` `BUY`, `TAKE_PROFIT` `SELL`\n- Price below market price: `STOP_LOSS` `SELL`, `TAKE_PROFIT` `BUY`\n\n\nWeight(IP): 1',
      operationId: 'postApiV3Order',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/api/v3/order', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiV3OrderQuery,
    response: { 200: 'Order', 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Trade'],
      summary: 'Cancel Order (TRADE)',
      description:
        'Cancel an active order.\n\nEither `orderId` or `origClientOrderId` must be sent.\n\nWeight(IP): 1',
      operationId: 'deleteApiV3Order',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/api/v3/order/cancelReplace', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV3OrderCancelReplaceQuery,
    response: { 200: ApiModel.postApiV3OrderCancelReplaceResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Trade'],
      summary: 'Cancel an Existing Order and Send a New Order (Trade)',
      description:
        'Cancels an existing order and places a new order on the same symbol.\n\nFilters and Order Count are evaluated before the processing of the cancellation and order placement occurs.\n\nA new order that was not attempted (i.e. when newOrderResult: NOT_ATTEMPTED), will still increase the order count by 1.\n\nWeight(IP): 1',
      operationId: 'postApiV3OrderCancelReplace',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/api/v3/openOrders', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3OpenOrdersQuery,
    response: { 200: ApiModel.getApiV3OpenOrdersResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Trade'],
      summary: 'Current Open Orders (USER_DATA)',
      description:
        'Get all open orders on a symbol. Careful when accessing this with no symbol.\n\nWeight(IP):\n- `6` for a single symbol;\n- `80` when the symbol parameter is omitted;',
      operationId: 'getApiV3OpenOrders',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/api/v3/openOrders', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiV3OpenOrdersQuery,
    response: { 200: ApiModel.deleteApiV3OpenOrdersResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Trade'],
      summary: 'Cancel all Open Orders on a Symbol (TRADE)',
      description:
        'Cancels all active orders on a symbol.\nThis includes OCO orders.\n\nWeight(IP): 1',
      operationId: 'deleteApiV3OpenOrders',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/api/v3/allOrders', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3AllOrdersQuery,
    response: { 200: ApiModel.getApiV3AllOrdersResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Trade'],
      summary: 'All Orders (USER_DATA)',
      description:
        'Get all account orders; active, canceled, or filled..\n\n- If `orderId` is set, it will get orders >= that `orderId`. Otherwise most recent orders are returned.\n- For some historical orders `cummulativeQuoteQty` will be < 0, meaning the data is not available at this time.\n- If `startTime` and/or `endTime` provided, `orderId` is not required\n\nWeight(IP): 20',
      operationId: 'getApiV3AllOrders',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/api/v3/orderList/oco', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV3OrderListOcoQuery,
    response: { 200: ApiModel.postApiV3OrderListOcoResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Trade'],
      summary: 'New Order list - OCO (TRADE)',
      description:
        'Send in an one-cancels-the-other (OCO) pair, where activation of one order immediately cancels the other.\n\n- An `OCO` has 2 orders called the above order and below order.\n- One of the orders must be a `LIMIT_MAKER` order and the other must be `STOP_LOSS` or`STOP_LOSS_LIMIT` order.\n- Price restrictions:\n    - If the `OCO` is on the `SELL` side: `LIMIT_MAKER` price > Last Traded Price > stopPrice\n    - If the `OCO` is on the `BUY` side: `LIMIT_MAKER` price < Last Traded Price < stopPrice\n- OCOs add 2 orders to the unfilled order count, `EXCHANGE_MAX_ORDERS` filter, and the `MAX_NUM_ORDERS` filter.\n\nWeight(IP): 1',
      operationId: 'postApiV3OrderListOco',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/api/v3/orderList/oto', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV3OrderListOtoQuery,
    response: { 200: ApiModel.postApiV3OrderListOtoResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Trade'],
      summary: 'New Order List - OTO (TRADE)',
      description:
        'Places an `OTO`.\n- An `OTO` (One-Triggers-the-Other) is an order list comprised of 2 orders.\n- The first order is called the working order and must be `LIMIT` or `LIMIT_MAKER`. Initially, only the working order goes on the order book.\n- The second order is called the pending order. It can be any order type except for `MARKET` orders using parameter `quoteOrderQty`. The pending order is only placed on the order book when the working order gets fully filled.\n- If either the working order or the pending order is cancelled individually, the other order in the order list will also be canceled or expired.\n- When the order list is placed, if the working order gets immediately fully filled, the placement response will show the working order as `FILLED` but the pending order will still appear as `PENDING_NEW`. You need to query the status of the pending order again to see its updated status.\n- OTOs add 2 orders to the unfilled order count, `EXCHANGE_MAX_NUM_ORDERS` filter and `MAX_NUM_ORDERS` filter.\n\nWeight: 1',
      operationId: 'postApiV3OrderListOto',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/api/v3/orderList/otoco', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV3OrderListOtocoQuery,
    response: { 200: ApiModel.postApiV3OrderListOtocoResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Trade'],
      summary: 'New Order List - OTOCO (TRADE)',
      description:
        'Place an `OTOCO`.\n- An `OTOCO` (One-Triggers-One-Cancels-the-Other) is an order list comprised of 3 orders.\n- The first order is called the working order and must be `LIMIT` or `LIMIT_MAKER`. Initially, only the working order goes on the order book.\n  - The behavior of the working order is the same as the `OTO`.\n- `OTOCO` has 2 pending orders (pending above and pending below), forming an `OCO` pair. The pending orders are only placed on the order book when the working order gets fully filled.\n  - The rules of the pending above and pending below follow the same rules as the Order List `OCO`.\n- OTOCOs add 3 orders against the unfilled order count, `EXCHANGE_MAX_NUM_ORDERS` filter, and `MAX_NUM_ORDERS` filter.\n\nWeight: 1',
      operationId: 'postApiV3OrderListOtoco',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/api/v3/orderList', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3OrderListQuery,
    response: { 200: ApiModel.getApiV3OrderListResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Trade'],
      summary: 'Query OCO (USER_DATA)',
      description:
        'Retrieves a specific OCO based on provided optional parameters\n\nWeight(IP): 4',
      operationId: 'getApiV3OrderList',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/api/v3/orderList', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiV3OrderListQuery,
    response: { 200: 'OcoOrder', 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Trade'],
      summary: 'Cancel OCO (TRADE)',
      description:
        'Cancel an entire Order List\n\nCanceling an individual leg will cancel the entire OCO\n\nWeight(IP): 1',
      operationId: 'deleteApiV3OrderList',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/api/v3/allOrderList', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3AllOrderListQuery,
    response: { 200: ApiModel.getApiV3AllOrderListResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Trade'],
      summary: 'Query all OCO (USER_DATA)',
      description: 'Retrieves all OCO based on provided optional parameters\n\nWeight(IP): 20',
      operationId: 'getApiV3AllOrderList',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/api/v3/openOrderList', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3OpenOrderListQuery,
    response: { 200: ApiModel.getApiV3OpenOrderListResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Trade'],
      summary: 'Query Open OCO (USER_DATA)',
      description: 'Weight(IP): 6',
      operationId: 'getApiV3OpenOrderList',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/api/v3/sor/order', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV3SorOrderQuery,
    response: { 200: ApiModel.postApiV3SorOrderResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Trade'],
      summary: 'New order using SOR (TRADE)',
      description: 'Weight(IP): 6',
      operationId: 'postApiV3SorOrder',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/api/v3/sor/order/test', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.postApiV3SorOrderTestQuery,
    response: { 200: ApiModel.postApiV3SorOrderTestResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Trade'],
      summary: 'Test new order using SOR (TRADE)',
      description:
        'Test new order creation and signature/recvWindow using smart order routing (SOR).\nCreates and validates a new order but does not send it into the matching engine.\n\nWeight(IP):\n  - Without computeCommissionRates: `1`\n  - With computeCommissionRates: `20`',
      operationId: 'postApiV3SorOrderTest',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/api/v3/account', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3AccountQuery,
    response: { 200: 'Account', 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Trade'],
      summary: 'Account Information (USER_DATA)',
      description: 'Get current account information.\n\nWeight(IP): 20',
      operationId: 'getApiV3Account',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/api/v3/myTrades', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3MyTradesQuery,
    response: { 200: ApiModel.getApiV3MyTradesResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Trade'],
      summary: 'Account Trade List (USER_DATA)',
      description:
        "Get trades for a specific account and symbol.\n\nIf `fromId` is set, it will get id >= that `fromId`. Otherwise most recent orders are returned.\n\nThe time between startTime and endTime can't be longer than 24 hours.\nThese are the supported combinations of all parameters:\n\n  symbol\n\n  symbol + orderId\n\n  symbol + startTime\n\n  symbol + endTime\n\n  symbol + fromId\n\n  symbol + startTime + endTime\n\n  symbol+ orderId + fromId\n\nWeight(IP): 20",
      operationId: 'getApiV3MyTrades',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/api/v3/rateLimit/order', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3RateLimitOrderQuery,
    response: { 200: ApiModel.getApiV3RateLimitOrderResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Trade'],
      summary: 'Query Current Order Count Usage (TRADE)',
      description:
        "Displays the user's current order count usage for all intervals.\n\nWeight(IP): 40",
      operationId: 'getApiV3RateLimitOrder',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/api/v3/myPreventedMatches', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3MyPreventedMatchesQuery,
    response: { 200: ApiModel.getApiV3MyPreventedMatchesResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Trade'],
      summary: 'Query Prevented Matches',
      description:
        'Displays the list of orders that were expired because of STP.\n\nFor additional information on what a Prevented match is, as well as Self Trade Prevention (STP), please refer to our STP FAQ page.\n\nThese are the combinations supported:\n\n* symbol + preventedMatchId\n* symbol + orderId\n* symbol + orderId + fromPreventedMatchId (limit will default to 500)\n* symbol + orderId + fromPreventedMatchId + limit\n\nWeight(IP):\n\nCase \t                          Weight\nIf symbol is invalid: \t        2\nQuerying by preventedMatchId: \t2\nQuerying by orderId: \t          20',
      operationId: 'getApiV3MyPreventedMatches',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/api/v3/myAllocations', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3MyAllocationsQuery,
    response: { 200: ApiModel.getApiV3MyAllocationsResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Trade'],
      summary: 'Query Allocations (USER_DATA)',
      description:
        "Retrieves allocations resulting from SOR order placement.\n\nWeight: 20\n\nSupported parameter combinations:\nParameters \t                          Response\nsymbol \t                              allocations from oldest to newest\nsymbol + startTime \t                  oldest allocations since startTime\nsymbol + endTime \t                    newest allocations until endTime\nsymbol + startTime + endTime \t        allocations within the time range\nsymbol + fromAllocationId \t          allocations by allocation ID\nsymbol + orderId \t                    allocations related to an order starting with oldest\nsymbol + orderId + fromAllocationId \tallocations related to an order by allocation ID\n\nNote: The time between startTime and endTime can't be longer than 24 hours.",
      operationId: 'getApiV3MyAllocations',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .get('/api/v3/account/commission', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV3AccountCommissionQuery,
    response: { 200: ApiModel.getApiV3AccountCommissionResponse200, 400: 'Error', 401: 'Error' },
    detail: {
      tags: ['Trade'],
      summary: 'Query Commission Rates (USER_DATA)',
      description: 'Get current account commission rates.\n\nWeight: 20',
      operationId: 'getApiV3AccountCommission',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .put('/api/v3/userDataStream', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.putApiV3UserDataStreamQuery,
    response: { 200: ApiModel.putApiV3UserDataStreamResponse200, 400: 'Error' },
    detail: {
      tags: ['Stream'],
      summary: 'Ping/Keep-alive a ListenKey (USER_STREAM)',
      description:
        "Keepalive a user data stream to prevent a time out. User data streams will close after 60 minutes. It's recommended to send a ping about every 30 minutes.\n\nWeight: 2",
      operationId: 'putApiV3UserDataStream',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/api/v3/userDataStream', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.postApiV3UserDataStreamResponse200 },
    detail: {
      tags: ['Stream'],
      summary: 'Create a ListenKey (USER_STREAM)',
      description:
        'Start a new user data stream.\nThe stream will close after 60 minutes unless a keepalive is sent. If the account has an active `listenKey`, that `listenKey` will be returned and its validity will be extended for 60 minutes.\n\nWeight: 2',
      operationId: 'postApiV3UserDataStream',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .delete('/api/v3/userDataStream', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.deleteApiV3UserDataStreamQuery,
    response: { 200: ApiModel.deleteApiV3UserDataStreamResponse200, 400: 'Error' },
    detail: {
      tags: ['Stream'],
      summary: 'Close a ListenKey (USER_STREAM)',
      description: 'Close out a user data stream.\n\nWeight: 2',
      operationId: 'deleteApiV3UserDataStream',
      security: [{ ApiKeyAuth: [] }],
    },
  })
