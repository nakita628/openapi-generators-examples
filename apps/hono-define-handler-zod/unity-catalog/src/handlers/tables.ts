import { Hono } from 'hono'
import {
  getTablesHandler,
  postTablesHandler,
  getTablesFullNameHandler,
  deleteTablesFullNameHandler,
  patchTablesFullNameHandler,
} from '../routes'

export const tablesHandler = new Hono()
  .get(
    '/tables',
    getTablesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tables',
    postTablesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tables/:full_name',
    getTablesFullNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/tables/:full_name',
    deleteTablesFullNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/tables/:full_name',
    patchTablesFullNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
