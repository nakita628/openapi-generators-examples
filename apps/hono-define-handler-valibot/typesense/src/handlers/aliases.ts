import { Hono } from 'hono'
import {
  getAliasesHandler,
  getAliasesAliasNameHandler,
  putAliasesAliasNameHandler,
  deleteAliasesAliasNameHandler,
} from '../routes'

export const aliasesHandler = new Hono()
  .get(
    '/aliases',
    getAliasesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/aliases/:aliasName',
    getAliasesAliasNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/aliases/:aliasName',
    putAliasesAliasNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/aliases/:aliasName',
    deleteAliasesAliasNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
