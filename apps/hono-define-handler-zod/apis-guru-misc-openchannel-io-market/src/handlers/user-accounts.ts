import { Hono } from 'hono'
import {
  getUserAccountsHandler,
  getUserAccountsUserAccountIdHandler,
  postUserAccountsUserAccountIdHandler,
  deleteUserAccountsUserAccountIdHandler,
  patchUserAccountsUserAccountIdHandler,
} from '../routes'

export const userAccountsHandler = new Hono()
  .get(
    '/userAccounts',
    getUserAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/userAccounts/:userAccountId',
    getUserAccountsUserAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/userAccounts/:userAccountId',
    postUserAccountsUserAccountIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/userAccounts/:userAccountId',
    deleteUserAccountsUserAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/userAccounts/:userAccountId',
    patchUserAccountsUserAccountIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
