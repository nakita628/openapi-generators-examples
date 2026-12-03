import { Hono } from 'hono'
import {
  getAccountsHandler,
  postAccountsAccountOrderImpactHandler,
  getAccountsAccountOrdersHandler,
  postAccountsAccountOrdersHandler,
  getAccountsAccountOrdersCustomerOrderIdHandler,
  putAccountsAccountOrdersCustomerOrderIdHandler,
  deleteAccountsAccountOrdersCustomerOrderIdHandler,
  getAccountsAccountPositionsHandler,
  getAccountsAccountSummaryHandler,
  getAccountsAccountTradesHandler,
} from '../routes'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    getAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:account/order_impact',
    postAccountsAccountOrderImpactHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:account/orders',
    getAccountsAccountOrdersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:account/orders',
    postAccountsAccountOrdersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:account/orders/:CustomerOrderId',
    getAccountsAccountOrdersCustomerOrderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/:account/orders/:CustomerOrderId',
    putAccountsAccountOrdersCustomerOrderIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounts/:account/orders/:CustomerOrderId',
    deleteAccountsAccountOrdersCustomerOrderIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:account/positions',
    getAccountsAccountPositionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:account/summary',
    getAccountsAccountSummaryHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:account/trades',
    getAccountsAccountTradesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
