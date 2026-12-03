import { Hono } from 'hono'
import {
  getAccountsHandler,
  postAccountsHandler,
  deleteAccountsHandler,
  patchAccountsHandler,
} from '../routes'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    getAccountsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts',
    postAccountsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounts',
    deleteAccountsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/accounts',
    patchAccountsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
