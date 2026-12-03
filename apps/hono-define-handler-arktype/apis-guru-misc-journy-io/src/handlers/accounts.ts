import { Hono } from 'hono'
import {
  deleteAccountsHandler,
  postAccountsUpsertHandler,
  postAccountsUsersAddHandler,
  postAccountsUsersRemoveHandler,
} from '../routes'

export const accountsHandler = new Hono()
  .delete(
    '/accounts',
    deleteAccountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/upsert',
    postAccountsUpsertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/users/add',
    postAccountsUsersAddHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/users/remove',
    postAccountsUsersRemoveHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
