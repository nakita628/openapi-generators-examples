import { Hono } from 'hono'
import {
  putDbaasMysqlServiceNameUserUsernamePasswordResetHandler,
  getDbaasMysqlNameHandler,
  putDbaasMysqlNameHandler,
  postDbaasMysqlNameHandler,
  deleteDbaasMysqlNameHandler,
  postDbaasMysqlServiceNameUserHandler,
  deleteDbaasMysqlServiceNameDatabaseDatabaseNameHandler,
  putDbaasMysqlNameMaintenanceStartHandler,
  getDbaasMysqlServiceNameUserUsernamePasswordRevealHandler,
  putDbaasMysqlNameEnableWritesHandler,
  postDbaasMysqlNameMigrationStopHandler,
  deleteDbaasMysqlServiceNameUserUsernameHandler,
  postDbaasMysqlServiceNameDatabaseHandler,
} from '../routes'

export const dbaasMysqlHandler = new Hono()
  .put(
    '/dbaas-mysql/:service-name/user/:username/password/reset',
    putDbaasMysqlServiceNameUserUsernamePasswordResetHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dbaas-mysql/:name',
    getDbaasMysqlNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dbaas-mysql/:name',
    putDbaasMysqlNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dbaas-mysql/:name',
    postDbaasMysqlNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dbaas-mysql/:name',
    deleteDbaasMysqlNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dbaas-mysql/:service-name/user',
    postDbaasMysqlServiceNameUserHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dbaas-mysql/:service-name/database/:database-name',
    deleteDbaasMysqlServiceNameDatabaseDatabaseNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dbaas-mysql/:name/maintenance/start',
    putDbaasMysqlNameMaintenanceStartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dbaas-mysql/:service-name/user/:username/password/reveal',
    getDbaasMysqlServiceNameUserUsernamePasswordRevealHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dbaas-mysql/:name/enable/writes',
    putDbaasMysqlNameEnableWritesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dbaas-mysql/:name/migration/stop',
    postDbaasMysqlNameMigrationStopHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dbaas-mysql/:service-name/user/:username',
    deleteDbaasMysqlServiceNameUserUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dbaas-mysql/:service-name/database',
    postDbaasMysqlServiceNameDatabaseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
