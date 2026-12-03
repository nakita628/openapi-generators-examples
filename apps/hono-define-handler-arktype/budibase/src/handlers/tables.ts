import { Hono } from 'hono'
import {
  postTablesTableIdRowsHandler,
  getTablesTableIdRowsRowIdHandler,
  putTablesTableIdRowsRowIdHandler,
  deleteTablesTableIdRowsRowIdHandler,
  postTablesTableIdRowsSearchHandler,
  postTablesHandler,
  getTablesTableIdHandler,
  putTablesTableIdHandler,
  deleteTablesTableIdHandler,
  postTablesSearchHandler,
} from '../routes'

export const tablesHandler = new Hono()
  .post(
    '/tables/:tableId/rows',
    postTablesTableIdRowsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tables/:tableId/rows/:rowId',
    getTablesTableIdRowsRowIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tables/:tableId/rows/:rowId',
    putTablesTableIdRowsRowIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tables/:tableId/rows/:rowId',
    deleteTablesTableIdRowsRowIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tables/:tableId/rows/search',
    postTablesTableIdRowsSearchHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tables',
    postTablesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tables/:tableId',
    getTablesTableIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/tables/:tableId',
    putTablesTableIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tables/:tableId',
    deleteTablesTableIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tables/search',
    postTablesSearchHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
