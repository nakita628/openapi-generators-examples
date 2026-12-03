import { Hono } from 'hono'
import {
  getDbaasOpensearchNameAclConfigHandler,
  putDbaasOpensearchNameAclConfigHandler,
  deleteDbaasOpensearchServiceNameUserUsernameHandler,
  postDbaasOpensearchServiceNameUserHandler,
  putDbaasOpensearchServiceNameUserUsernamePasswordResetHandler,
  putDbaasOpensearchNameMaintenanceStartHandler,
  getDbaasOpensearchServiceNameUserUsernamePasswordRevealHandler,
  getDbaasOpensearchNameHandler,
  putDbaasOpensearchNameHandler,
  postDbaasOpensearchNameHandler,
  deleteDbaasOpensearchNameHandler,
} from '../routes'

export const dbaasOpensearchHandler = new Hono()
  .get(
    '/dbaas-opensearch/:name/acl-config',
    getDbaasOpensearchNameAclConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dbaas-opensearch/:name/acl-config',
    putDbaasOpensearchNameAclConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dbaas-opensearch/:service-name/user/:username',
    deleteDbaasOpensearchServiceNameUserUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dbaas-opensearch/:service-name/user',
    postDbaasOpensearchServiceNameUserHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dbaas-opensearch/:service-name/user/:username/password/reset',
    putDbaasOpensearchServiceNameUserUsernamePasswordResetHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dbaas-opensearch/:name/maintenance/start',
    putDbaasOpensearchNameMaintenanceStartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dbaas-opensearch/:service-name/user/:username/password/reveal',
    getDbaasOpensearchServiceNameUserUsernamePasswordRevealHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dbaas-opensearch/:name',
    getDbaasOpensearchNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dbaas-opensearch/:name',
    putDbaasOpensearchNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dbaas-opensearch/:name',
    postDbaasOpensearchNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dbaas-opensearch/:name',
    deleteDbaasOpensearchNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
