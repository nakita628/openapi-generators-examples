import { Hono } from 'hono'
import { getAliasNameHandler, headAliasNameHandler, getAliasHandler } from '../routes'

export const aliasHandler = new Hono()
  .get(
    '/_alias/:name',
    getAliasNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/_alias/:name',
    headAliasNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_alias',
    getAliasHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
