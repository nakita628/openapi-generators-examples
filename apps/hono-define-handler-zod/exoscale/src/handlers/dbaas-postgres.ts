import { Hono } from 'hono'
import {
  postDbaasPostgresServiceUpgradeCheckHandler,
  postDbaasPostgresServiceNameConnectionPoolHandler,
  deleteDbaasPostgresServiceNameDatabaseDatabaseNameHandler,
  postDbaasPostgresNameMigrationStopHandler,
  postDbaasPostgresServiceNameUserHandler,
  postDbaasPostgresServiceNameDatabaseHandler,
  deleteDbaasPostgresServiceNameUserUsernameHandler,
  putDbaasPostgresServiceNameUserUsernameAllowReplicationHandler,
  putDbaasPostgresNameMaintenanceStartHandler,
  putDbaasPostgresServiceNameConnectionPoolConnectionPoolNameHandler,
  deleteDbaasPostgresServiceNameConnectionPoolConnectionPoolNameHandler,
  getDbaasPostgresServiceNameUserUsernamePasswordRevealHandler,
  getDbaasPostgresNameHandler,
  putDbaasPostgresNameHandler,
  postDbaasPostgresNameHandler,
  deleteDbaasPostgresNameHandler,
  putDbaasPostgresServiceNameUserUsernamePasswordResetHandler,
} from '../routes'

export const dbaasPostgresHandler = new Hono()
  .post(
    '/dbaas-postgres/:service/upgrade-check',
    postDbaasPostgresServiceUpgradeCheckHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dbaas-postgres/:service-name/connection-pool',
    postDbaasPostgresServiceNameConnectionPoolHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dbaas-postgres/:service-name/database/:database-name',
    deleteDbaasPostgresServiceNameDatabaseDatabaseNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dbaas-postgres/:name/migration/stop',
    postDbaasPostgresNameMigrationStopHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dbaas-postgres/:service-name/user',
    postDbaasPostgresServiceNameUserHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dbaas-postgres/:service-name/database',
    postDbaasPostgresServiceNameDatabaseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dbaas-postgres/:service-name/user/:username',
    deleteDbaasPostgresServiceNameUserUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dbaas-postgres/:service-name/user/:username/allow-replication',
    putDbaasPostgresServiceNameUserUsernameAllowReplicationHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/dbaas-postgres/:name/maintenance/start',
    putDbaasPostgresNameMaintenanceStartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dbaas-postgres/:service-name/connection-pool/:connection-pool-name',
    putDbaasPostgresServiceNameConnectionPoolConnectionPoolNameHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/dbaas-postgres/:service-name/connection-pool/:connection-pool-name',
    deleteDbaasPostgresServiceNameConnectionPoolConnectionPoolNameHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/dbaas-postgres/:service-name/user/:username/password/reveal',
    getDbaasPostgresServiceNameUserUsernamePasswordRevealHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dbaas-postgres/:name',
    getDbaasPostgresNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dbaas-postgres/:name',
    putDbaasPostgresNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dbaas-postgres/:name',
    postDbaasPostgresNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dbaas-postgres/:name',
    deleteDbaasPostgresNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dbaas-postgres/:service-name/user/:username/password/reset',
    putDbaasPostgresServiceNameUserUsernamePasswordResetHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
