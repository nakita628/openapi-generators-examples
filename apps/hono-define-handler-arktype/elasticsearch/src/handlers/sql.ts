import { Hono } from 'hono'
import {
  postSqlCloseHandler,
  deleteSqlAsyncDeleteIdHandler,
  getSqlAsyncIdHandler,
  getSqlAsyncStatusIdHandler,
  getSqlHandler,
  postSqlHandler,
  getSqlTranslateHandler,
  postSqlTranslateHandler,
} from '../routes'

export const sqlHandler = new Hono()
  .post(
    '/_sql/close',
    postSqlCloseHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_sql/async/delete/:id',
    deleteSqlAsyncDeleteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_sql/async/:id',
    getSqlAsyncIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_sql/async/status/:id',
    getSqlAsyncStatusIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_sql',
    getSqlHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_sql',
    postSqlHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_sql/translate',
    getSqlTranslateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_sql/translate',
    postSqlTranslateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
