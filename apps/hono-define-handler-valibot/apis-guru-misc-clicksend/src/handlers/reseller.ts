import { Hono } from 'hono'
import {
  getResellerHandler,
  putResellerHandler,
  getResellerAccountsHandler,
  postResellerAccountsHandler,
  postResellerAccountsPublicHandler,
  getResellerAccountsClientUserIdHandler,
  putResellerAccountsClientUserIdHandler,
  putResellerTransferCreditHandler,
  getResellerSubdomainHandler,
} from '../routes'

export const resellerHandler = new Hono()
  .get(
    '/reseller',
    getResellerHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/reseller',
    putResellerHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reseller/accounts',
    getResellerAccountsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reseller/accounts',
    postResellerAccountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reseller/accounts-public',
    postResellerAccountsPublicHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reseller/accounts/:client_user_id',
    getResellerAccountsClientUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/reseller/accounts/:client_user_id',
    putResellerAccountsClientUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/reseller/transfer-credit',
    putResellerTransferCreditHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reseller/:subdomain',
    getResellerSubdomainHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
