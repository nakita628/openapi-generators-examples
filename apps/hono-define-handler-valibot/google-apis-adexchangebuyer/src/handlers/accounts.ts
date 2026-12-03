import { Hono } from 'hono'
import {
  getAccountsHandler,
  getAccountsIdHandler,
  putAccountsIdHandler,
  patchAccountsIdHandler,
} from '../routes'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    getAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:id',
    getAccountsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/:id',
    putAccountsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/accounts/:id',
    patchAccountsIdHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
