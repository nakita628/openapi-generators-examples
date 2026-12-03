import { Hono } from 'hono'
import {
  getDatabasesHandler,
  postDatabasesHandler,
  getDatabasesIdHandler,
  deleteDatabasesIdHandler,
  patchDatabasesIdHandler,
  postDatabasesIdSyncHandler,
} from '../routes'

export const databasesHandler = new Hono()
  .get(
    '/databases',
    getDatabasesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/databases',
    postDatabasesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/databases/:id',
    getDatabasesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/databases/:id',
    deleteDatabasesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/databases/:id',
    patchDatabasesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/databases/:id/sync',
    postDatabasesIdSyncHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
