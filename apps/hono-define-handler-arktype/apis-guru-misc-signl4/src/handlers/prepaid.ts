import { Hono } from 'hono'
import {
  getPrepaidBalanceHandler,
  getPrepaidSettingsHandler,
  putPrepaidSettingsHandler,
  getPrepaidTransactionsHandler,
} from '../routes'

export const prepaidHandler = new Hono()
  .get(
    '/prepaid/balance',
    getPrepaidBalanceHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/prepaid/settings',
    getPrepaidSettingsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/prepaid/settings',
    putPrepaidSettingsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/prepaid/transactions',
    getPrepaidTransactionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
