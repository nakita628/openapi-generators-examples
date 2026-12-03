import { Hono } from 'hono'
import {
  getInstancesHandler,
  postInstancesHandler,
  getInstancesInstanceIdHandler,
  postInstancesInstanceIdHandler,
  deleteInstancesInstanceIdHandler,
  getInstancesInstanceIdPluginsHandler,
  postInstancesInstanceIdPluginsHandler,
  getInstancesInstanceIdPluginsPluginSlugOrIdHandler,
  postInstancesInstanceIdPluginsPluginSlugOrIdHandler,
  deleteInstancesInstanceIdPluginsPluginSlugOrIdHandler,
  getInstancesInstanceIdReadinessHandler,
  getInstancesInstanceIdConnectionsHandler,
  postInstancesInstanceIdApiServiceaccountsHandler,
  getInstancesInstanceIdApiServiceaccountsSearchHandler,
  getInstancesInstanceIdApiServiceaccountsServiceAccountIdHandler,
  deleteInstancesInstanceIdApiServiceaccountsServiceAccountIdHandler,
  getInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensHandler,
  postInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensHandler,
  deleteInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensTokenIdHandler,
  getInstancesInstanceIdUsersHandler,
} from '../routes'

export const instancesHandler = new Hono()
  .get(
    '/instances',
    getInstancesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/instances',
    postInstancesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:instanceId',
    getInstancesInstanceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/instances/:instanceId',
    postInstancesInstanceIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/instances/:instanceId',
    deleteInstancesInstanceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:instanceId/plugins',
    getInstancesInstanceIdPluginsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/instances/:instanceId/plugins',
    postInstancesInstanceIdPluginsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:instanceId/plugins/:pluginSlugOrId',
    getInstancesInstanceIdPluginsPluginSlugOrIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/instances/:instanceId/plugins/:pluginSlugOrId',
    postInstancesInstanceIdPluginsPluginSlugOrIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/instances/:instanceId/plugins/:pluginSlugOrId',
    deleteInstancesInstanceIdPluginsPluginSlugOrIdHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/instances/:instanceId/readiness',
    getInstancesInstanceIdReadinessHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:instanceId/connections',
    getInstancesInstanceIdConnectionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/instances/:instanceId/api/serviceaccounts',
    postInstancesInstanceIdApiServiceaccountsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:instanceId/api/serviceaccounts/search',
    getInstancesInstanceIdApiServiceaccountsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId',
    getInstancesInstanceIdApiServiceaccountsServiceAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId',
    deleteInstancesInstanceIdApiServiceaccountsServiceAccountIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId/tokens',
    getInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId/tokens',
    postInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/instances/:instanceId/api/serviceaccounts/:serviceAccountId/tokens/:tokenId',
    deleteInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensTokenIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/instances/:instanceId/users',
    getInstancesInstanceIdUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
