import { Hono } from 'hono'
import {
  getAliasesHandler,
  putAliasesHandler,
  postAliasesHandler,
  deleteAliasesHandler,
  getAliasesAllHandler,
} from '../routes'

export const aliasesHandler = new Hono()
  .get(
    '/aliases',
    getAliasesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/aliases',
    putAliasesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/aliases',
    postAliasesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/aliases',
    deleteAliasesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/aliases/all',
    getAliasesAllHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
