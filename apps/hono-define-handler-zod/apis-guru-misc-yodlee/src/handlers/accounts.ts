import { Hono } from 'hono'
import {
  getAccountsHandler,
  postAccountsHandler,
  postAccountsEvaluateAddressHandler,
  getAccountsHistoricalBalancesHandler,
  getAccountsAccountIdHandler,
  putAccountsAccountIdHandler,
  deleteAccountsAccountIdHandler,
} from '../routes'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    getAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts',
    postAccountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/evaluateAddress',
    postAccountsEvaluateAddressHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/historicalBalances',
    getAccountsHistoricalBalancesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId',
    getAccountsAccountIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/:accountId',
    putAccountsAccountIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounts/:accountId',
    deleteAccountsAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
