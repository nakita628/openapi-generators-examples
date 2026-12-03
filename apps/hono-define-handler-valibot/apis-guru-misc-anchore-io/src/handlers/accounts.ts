import { Hono } from 'hono'
import {
  getAccountsHandler,
  postAccountsHandler,
  getAccountsAccountnameHandler,
  deleteAccountsAccountnameHandler,
  putAccountsAccountnameStateHandler,
  getAccountsAccountnameUsersHandler,
  postAccountsAccountnameUsersHandler,
  getAccountsAccountnameUsersUsernameHandler,
  deleteAccountsAccountnameUsersUsernameHandler,
  getAccountsAccountnameUsersUsernameCredentialsHandler,
  postAccountsAccountnameUsersUsernameCredentialsHandler,
  deleteAccountsAccountnameUsersUsernameCredentialsHandler,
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
    '/accounts/:accountname',
    getAccountsAccountnameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounts/:accountname',
    deleteAccountsAccountnameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/:accountname/state',
    putAccountsAccountnameStateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountname/users',
    getAccountsAccountnameUsersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:accountname/users',
    postAccountsAccountnameUsersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountname/users/:username',
    getAccountsAccountnameUsersUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounts/:accountname/users/:username',
    deleteAccountsAccountnameUsersUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountname/users/:username/credentials',
    getAccountsAccountnameUsersUsernameCredentialsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:accountname/users/:username/credentials',
    postAccountsAccountnameUsersUsernameCredentialsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounts/:accountname/users/:username/credentials',
    deleteAccountsAccountnameUsersUsernameCredentialsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
