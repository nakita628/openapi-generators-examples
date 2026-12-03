import { Hono } from 'hono'
import {
  getAccountsHandler,
  postAccountsHandler,
  getAccountsIdHandler,
  putAccountsIdHandler,
  deleteAccountsIdHandler,
  patchAccountsIdHandler,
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
    '/accounts/:id',
    getAccountsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/:id',
    putAccountsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounts/:id',
    deleteAccountsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/accounts/:id',
    patchAccountsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
