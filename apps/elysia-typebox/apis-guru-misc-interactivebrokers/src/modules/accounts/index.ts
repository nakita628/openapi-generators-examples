import { Elysia, t } from 'elysia'
import {
  OrderStateSchema,
  OrderStatusSchema,
  OrderTypeSchema,
  TimeInForceSchema,
} from '../../components/schemas'
import { AccountsModel } from './model'

export const accounts = new Elysia()
  .model({
    OrderState: OrderStateSchema,
    OrderStatus: OrderStatusSchema,
    OrderType: OrderTypeSchema,
    TimeInForce: TimeInForceSchema,
  })
  .get('/accounts', ({ query }) => { throw new Error('Not implemented') }, {
    query: AccountsModel.getAccountsQuery,
    response: {
      200: AccountsModel.getAccountsResponse200,
      202: t.Void(),
      204: t.Void(),
      401: t.Void(),
      403: t.Void(),
      408: t.Void(),
    },
    detail: {
      tags: ['Account & Portfolio'],
      summary: 'Brokerage Accounts',
      description: 'Allows the caller to request a list of accounts associated with the session.',
      operationId: 'getAccounts',
    },
  })
  .post('/accounts/:account/order_impact', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.postAccountsByAccountOrder_impactParams,
    body: AccountsModel.postAccountsByAccountOrder_impactBody,
    response: {
      200: AccountsModel.postAccountsByAccountOrder_impactResponse200,
      202: t.Void(),
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      408: t.Void(),
    },
    detail: {
      tags: ['Order Margin Requirements'],
      summary: 'Return margin impact info',
      description:
        'This endpoint allows the consumer to check the impact that an order would have on the account, including margin, NLV and estimated commission costs.\nTo specify the contract, you provide a value for the ContractId field, OR Ticker/ListingExchange/InstrumentType=STK for stocks OR Ticker/Currency/InstrumentType=CASH for FX.\n',
      operationId: 'postAccountsByAccountOrder_impact',
    },
  })
  .get('/accounts/:account/orders', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountsByAccountOrdersParams,
    response: {
      200: AccountsModel.getAccountsByAccountOrdersResponse200,
      202: t.Void(),
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      408: t.Void(),
    },
    detail: {
      tags: ['Orders'],
      summary: 'Open Orders',
      description: 'Returns a list of orders for the account passed in the URL',
      operationId: 'getAccountsByAccountOrders',
    },
  })
  .post('/accounts/:account/orders', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.postAccountsByAccountOrdersParams,
    body: AccountsModel.postAccountsByAccountOrdersBody,
    response: {
      200: AccountsModel.postAccountsByAccountOrdersResponse200,
      202: t.Void(),
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      408: t.Void(),
    },
    detail: {
      tags: ['Orders'],
      summary: 'Place Order',
      description: 'Places order',
      operationId: 'postAccountsByAccountOrders',
    },
  })
  .get('/accounts/:account/orders/:CustomerOrderId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountsByAccountOrdersByCustomerOrderIdParams,
    response: {
      200: AccountsModel.getAccountsByAccountOrdersByCustomerOrderIdResponse200,
      202: t.Void(),
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      408: t.Void(),
    },
    detail: {
      tags: ['Orders'],
      summary: 'Return specific order info',
      description:
        'Returns the order with the referenced Customer Order ID for the account passed in the URL.',
      operationId: 'getAccountsByAccountOrdersByCustomerOrderId',
    },
  })
  .put('/accounts/:account/orders/:CustomerOrderId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.putAccountsByAccountOrdersByCustomerOrderIdParams,
    body: AccountsModel.putAccountsByAccountOrdersByCustomerOrderIdBody,
    response: {
      200: AccountsModel.putAccountsByAccountOrdersByCustomerOrderIdResponse200,
      202: t.Void(),
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      408: t.Void(),
    },
    detail: {
      tags: ['Orders'],
      summary: 'Modify Order',
      description:
        'Allows the caller to modify the order with the referenced Customer Order ID specified in the URL. A separate Customer Order ID must be provided in the request body for the modification.',
      operationId: 'putAccountsByAccountOrdersByCustomerOrderId',
    },
  })
  .delete('/accounts/:account/orders/:CustomerOrderId', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.deleteAccountsByAccountOrdersByCustomerOrderIdParams,
    response: {
      200: AccountsModel.deleteAccountsByAccountOrdersByCustomerOrderIdResponse200,
      202: t.Void(),
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      408: t.Void(),
    },
    detail: {
      tags: ['Orders'],
      summary: 'Cancel Order',
      description:
        'Cancels the order with the referenced Customer Order ID for the account passed in the URL.',
      operationId: 'deleteAccountsByAccountOrdersByCustomerOrderId',
    },
  })
  .get('/accounts/:account/positions', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountsByAccountPositionsParams,
    response: {
      200: AccountsModel.getAccountsByAccountPositionsResponse200,
      202: t.Void(),
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      408: t.Void(),
    },
    detail: {
      tags: ['Account & Portfolio'],
      summary: 'Account Positions',
      description: 'Returns a list of positions for the indicated account. ',
      operationId: 'getAccountsByAccountPositions',
    },
  })
  .get('/accounts/:account/summary', ({ params }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountsByAccountSummaryParams,
    response: {
      200: AccountsModel.getAccountsByAccountSummaryResponse200,
      202: t.Void(),
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      408: t.Void(),
    },
    detail: {
      tags: ['Account & Portfolio'],
      summary: 'Account Values Summary',
      description:
        'Returns a list of account and margin balances associated with the account passed in the URL',
      operationId: 'getAccountsByAccountSummary',
    },
  })
  .get('/accounts/:account/trades', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: AccountsModel.getAccountsByAccountTradesParams,
    body: AccountsModel.getAccountsByAccountTradesBody,
    response: {
      200: AccountsModel.getAccountsByAccountTradesResponse200,
      202: t.Void(),
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      408: t.Void(),
    },
    detail: {
      tags: ['Trades'],
      summary: 'Returns trades in account',
      description:
        "Returns a list of trades for the account starting at the given 'since' date to the current time (now()). Timezone is UTC. Any request with a future since date or going further than one week will result in an HTTP 400 bad request response. Calling /trades without since will return all trades for the past 24 hours.\n",
      operationId: 'getAccountsByAccountTrades',
    },
  })
