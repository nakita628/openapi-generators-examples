import { Hono } from 'hono'
import {
  getDbaasClickhouseNameHandler,
  putDbaasClickhouseNameHandler,
  postDbaasClickhouseNameHandler,
  deleteDbaasClickhouseNameHandler,
  getDbaasClickhouseServiceNameRoleHandler,
  deleteDbaasClickhouseServiceNameRoleRoleUuidHandler,
  putDbaasClickhouseServiceNameUserUsernamePasswordResetHandler,
  getDbaasClickhouseServiceNameAclConfigHandler,
  getDbaasClickhouseServiceNameUserHandler,
  postDbaasClickhouseServiceNameUserHandler,
  getDbaasClickhouseServiceNameUserUsernamePasswordRevealHandler,
  deleteDbaasClickhouseServiceNameUserUserUuidHandler,
  putDbaasClickhouseNameMaintenanceStartHandler,
} from '../routes'

export const dbaasClickhouseHandler = new Hono()
  .get(
    '/dbaas-clickhouse/:name',
    getDbaasClickhouseNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dbaas-clickhouse/:name',
    putDbaasClickhouseNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dbaas-clickhouse/:name',
    postDbaasClickhouseNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dbaas-clickhouse/:name',
    deleteDbaasClickhouseNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dbaas-clickhouse/:service-name/role',
    getDbaasClickhouseServiceNameRoleHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dbaas-clickhouse/:service-name/role/:role-uuid',
    deleteDbaasClickhouseServiceNameRoleRoleUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dbaas-clickhouse/:service-name/user/:username/password/reset',
    putDbaasClickhouseServiceNameUserUsernamePasswordResetHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dbaas-clickhouse/:service-name/acl-config',
    getDbaasClickhouseServiceNameAclConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dbaas-clickhouse/:service-name/user',
    getDbaasClickhouseServiceNameUserHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dbaas-clickhouse/:service-name/user',
    postDbaasClickhouseServiceNameUserHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dbaas-clickhouse/:service-name/user/:username/password/reveal',
    getDbaasClickhouseServiceNameUserUsernamePasswordRevealHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dbaas-clickhouse/:service-name/user/:user-uuid',
    deleteDbaasClickhouseServiceNameUserUserUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dbaas-clickhouse/:name/maintenance/start',
    putDbaasClickhouseNameMaintenanceStartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
