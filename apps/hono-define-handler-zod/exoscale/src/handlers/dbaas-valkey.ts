import { Hono } from 'hono'
import {
  postDbaasValkeyNameMigrationStopHandler,
  putDbaasValkeyServiceNameUserUsernamePasswordResetHandler,
  putDbaasValkeyServiceNameUserUsernameHandler,
  deleteDbaasValkeyServiceNameUserUsernameHandler,
  getDbaasValkeyNameHandler,
  putDbaasValkeyNameHandler,
  postDbaasValkeyNameHandler,
  deleteDbaasValkeyNameHandler,
  putDbaasValkeyNameMaintenanceStartHandler,
  getDbaasValkeyServiceNameUserUsernamePasswordRevealHandler,
  getDbaasValkeyServiceNameUserHandler,
  postDbaasValkeyServiceNameUserHandler,
} from '../routes'

export const dbaasValkeyHandler = new Hono()
  .post(
    '/dbaas-valkey/:name/migration/stop',
    postDbaasValkeyNameMigrationStopHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dbaas-valkey/:service-name/user/:username/password/reset',
    putDbaasValkeyServiceNameUserUsernamePasswordResetHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dbaas-valkey/:service-name/user/:username',
    putDbaasValkeyServiceNameUserUsernameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dbaas-valkey/:service-name/user/:username',
    deleteDbaasValkeyServiceNameUserUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dbaas-valkey/:name',
    getDbaasValkeyNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dbaas-valkey/:name',
    putDbaasValkeyNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dbaas-valkey/:name',
    postDbaasValkeyNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dbaas-valkey/:name',
    deleteDbaasValkeyNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dbaas-valkey/:name/maintenance/start',
    putDbaasValkeyNameMaintenanceStartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dbaas-valkey/:service-name/user/:username/password/reveal',
    getDbaasValkeyServiceNameUserUsernamePasswordRevealHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dbaas-valkey/:service-name/user',
    getDbaasValkeyServiceNameUserHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dbaas-valkey/:service-name/user',
    postDbaasValkeyServiceNameUserHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
