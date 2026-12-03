import { Hono } from 'hono'
import {
  getProviderAccountsHandler,
  putProviderAccountsHandler,
  getProviderAccountsProfileHandler,
  getProviderAccountsProviderAccountIdHandler,
  deleteProviderAccountsProviderAccountIdHandler,
  putProviderAccountsProviderAccountIdPreferencesHandler,
} from '../routes'

export const providerAccountsHandler = new Hono()
  .get(
    '/providerAccounts',
    getProviderAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/providerAccounts',
    putProviderAccountsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providerAccounts/profile',
    getProviderAccountsProfileHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/providerAccounts/:providerAccountId',
    getProviderAccountsProviderAccountIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/providerAccounts/:providerAccountId',
    deleteProviderAccountsProviderAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/providerAccounts/:providerAccountId/preferences',
    putProviderAccountsProviderAccountIdPreferencesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
