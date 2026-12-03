import { Hono } from 'hono'
import {
  getAliasHandler,
  putAliasHandler,
  getAliasNameHandler,
  putAliasNameHandler,
  postAliasNameHandler,
  headAliasNameHandler,
} from '../routes'

export const aliasHandler = new Hono()
  .get(
    '/_alias',
    getAliasHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_alias',
    putAliasHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_alias/:name',
    getAliasNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_alias/:name',
    putAliasNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_alias/:name',
    postAliasNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/_alias/:name',
    headAliasNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
