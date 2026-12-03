import { Hono } from 'hono'
import { postAliasesHandler, putAliasesNameHandler, postAliasesNameHandler } from '../routes'

export const aliasesHandler = new Hono()
  .post(
    '/_aliases',
    postAliasesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_aliases/:name',
    putAliasesNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_aliases/:name',
    postAliasesNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
