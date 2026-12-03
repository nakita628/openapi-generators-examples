import { Hono } from 'hono'
import {
  getMysqldatabasesHandler,
  postMysqldatabasesHandler,
  getMysqldatabasesDatabaseNameHandler,
  deleteMysqldatabasesDatabaseNameHandler,
  getMysqldatabasesDatabaseNameUsersHandler,
  postMysqldatabasesDatabaseNameUsersHandler,
  deleteMysqldatabasesDatabaseNameUsersUserNameHandler,
  putMysqldatabasesDatabaseNameUsersUserNamePasswordHandler,
  putMysqldatabasesDatabaseNameUsersUserNameStatusHandler,
} from '../routes'

export const mysqldatabasesHandler = new Hono()
  .get(
    '/mysqldatabases',
    getMysqldatabasesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mysqldatabases',
    postMysqldatabasesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mysqldatabases/:databaseName',
    getMysqldatabasesDatabaseNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/mysqldatabases/:databaseName',
    deleteMysqldatabasesDatabaseNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/mysqldatabases/:databaseName/users',
    getMysqldatabasesDatabaseNameUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mysqldatabases/:databaseName/users',
    postMysqldatabasesDatabaseNameUsersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/mysqldatabases/:databaseName/users/:userName',
    deleteMysqldatabasesDatabaseNameUsersUserNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/mysqldatabases/:databaseName/users/:userName/password',
    putMysqldatabasesDatabaseNameUsersUserNamePasswordHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/mysqldatabases/:databaseName/users/:userName/status',
    putMysqldatabasesDatabaseNameUsersUserNameStatusHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
