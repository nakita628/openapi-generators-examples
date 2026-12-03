import { Hono } from 'hono'
import {
  getAliasesHandler,
  postAliasesHandler,
  putAliasesAliasIdHandler,
  deleteAliasesAliasIdHandler,
} from '../routes'

export const aliasesHandler = new Hono()
  .get(
    '/aliases',
    getAliasesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/aliases',
    postAliasesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/aliases/:aliasId',
    putAliasesAliasIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/aliases/:aliasId',
    deleteAliasesAliasIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
