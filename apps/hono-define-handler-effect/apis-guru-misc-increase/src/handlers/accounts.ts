import { Hono } from 'hono'
import {
  getAccountsHandler,
  postAccountsHandler,
  getAccountsAccountIdHandler,
  patchAccountsAccountIdHandler,
  postAccountsAccountIdCloseHandler,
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
  .get(
    '/accounts/:account_id',
    getAccountsAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/accounts/:account_id',
    patchAccountsAccountIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:account_id/close',
    postAccountsAccountIdCloseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
