import { Hono } from 'hono'
import {
  getOutpostsInstancesIndexHandler,
  postOutpostsInstancesIndexHandler,
  getOutpostsInstancesUuidIndexHandler,
  putOutpostsInstancesUuidIndexHandler,
  deleteOutpostsInstancesUuidIndexHandler,
  patchOutpostsInstancesUuidIndexHandler,
  getOutpostsInstancesUuidHealthIndexHandler,
  postOutpostsInstancesUuidRebuildPermissionsIndexHandler,
  getOutpostsInstancesUuidUsedByIndexHandler,
  getOutpostsInstancesDefaultSettingsIndexHandler,
  getOutpostsLdapIndexHandler,
  getOutpostsLdapIdCheckAccessIndexHandler,
  getOutpostsProxyIndexHandler,
  getOutpostsRadiusIndexHandler,
  getOutpostsRadiusIdCheckAccessIndexHandler,
  getOutpostsServiceConnectionsAllIndexHandler,
  getOutpostsServiceConnectionsAllUuidIndexHandler,
  deleteOutpostsServiceConnectionsAllUuidIndexHandler,
  getOutpostsServiceConnectionsAllUuidStateIndexHandler,
  getOutpostsServiceConnectionsAllUuidUsedByIndexHandler,
  getOutpostsServiceConnectionsAllTypesIndexHandler,
  getOutpostsServiceConnectionsDockerIndexHandler,
  postOutpostsServiceConnectionsDockerIndexHandler,
  getOutpostsServiceConnectionsDockerUuidIndexHandler,
  putOutpostsServiceConnectionsDockerUuidIndexHandler,
  deleteOutpostsServiceConnectionsDockerUuidIndexHandler,
  patchOutpostsServiceConnectionsDockerUuidIndexHandler,
  getOutpostsServiceConnectionsDockerUuidUsedByIndexHandler,
  getOutpostsServiceConnectionsKubernetesIndexHandler,
  postOutpostsServiceConnectionsKubernetesIndexHandler,
  getOutpostsServiceConnectionsKubernetesUuidIndexHandler,
  putOutpostsServiceConnectionsKubernetesUuidIndexHandler,
  deleteOutpostsServiceConnectionsKubernetesUuidIndexHandler,
  patchOutpostsServiceConnectionsKubernetesUuidIndexHandler,
  getOutpostsServiceConnectionsKubernetesUuidUsedByIndexHandler,
} from '../routes'

export const outpostsHandler = new Hono()
  .get(
    '/outposts/instances/',
    getOutpostsInstancesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/outposts/instances/',
    postOutpostsInstancesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/outposts/instances/:uuid/',
    getOutpostsInstancesUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/outposts/instances/:uuid/',
    putOutpostsInstancesUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/outposts/instances/:uuid/',
    deleteOutpostsInstancesUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/outposts/instances/:uuid/',
    patchOutpostsInstancesUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/outposts/instances/:uuid/health/',
    getOutpostsInstancesUuidHealthIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/outposts/instances/:uuid/rebuild_permissions/',
    postOutpostsInstancesUuidRebuildPermissionsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/outposts/instances/:uuid/used_by/',
    getOutpostsInstancesUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/outposts/instances/default_settings/',
    getOutpostsInstancesDefaultSettingsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/outposts/ldap/',
    getOutpostsLdapIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/outposts/ldap/:id/check_access/',
    getOutpostsLdapIdCheckAccessIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/outposts/proxy/',
    getOutpostsProxyIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/outposts/radius/',
    getOutpostsRadiusIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/outposts/radius/:id/check_access/',
    getOutpostsRadiusIdCheckAccessIndexHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/outposts/service_connections/all/',
    getOutpostsServiceConnectionsAllIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/outposts/service_connections/all/:uuid/',
    getOutpostsServiceConnectionsAllUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/outposts/service_connections/all/:uuid/',
    deleteOutpostsServiceConnectionsAllUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/outposts/service_connections/all/:uuid/state/',
    getOutpostsServiceConnectionsAllUuidStateIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/outposts/service_connections/all/:uuid/used_by/',
    getOutpostsServiceConnectionsAllUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/outposts/service_connections/all/types/',
    getOutpostsServiceConnectionsAllTypesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/outposts/service_connections/docker/',
    getOutpostsServiceConnectionsDockerIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/outposts/service_connections/docker/',
    postOutpostsServiceConnectionsDockerIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/outposts/service_connections/docker/:uuid/',
    getOutpostsServiceConnectionsDockerUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/outposts/service_connections/docker/:uuid/',
    putOutpostsServiceConnectionsDockerUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/outposts/service_connections/docker/:uuid/',
    deleteOutpostsServiceConnectionsDockerUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/outposts/service_connections/docker/:uuid/',
    patchOutpostsServiceConnectionsDockerUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/outposts/service_connections/docker/:uuid/used_by/',
    getOutpostsServiceConnectionsDockerUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/outposts/service_connections/kubernetes/',
    getOutpostsServiceConnectionsKubernetesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/outposts/service_connections/kubernetes/',
    postOutpostsServiceConnectionsKubernetesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/outposts/service_connections/kubernetes/:uuid/',
    getOutpostsServiceConnectionsKubernetesUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/outposts/service_connections/kubernetes/:uuid/',
    putOutpostsServiceConnectionsKubernetesUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/outposts/service_connections/kubernetes/:uuid/',
    deleteOutpostsServiceConnectionsKubernetesUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/outposts/service_connections/kubernetes/:uuid/',
    patchOutpostsServiceConnectionsKubernetesUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/outposts/service_connections/kubernetes/:uuid/used_by/',
    getOutpostsServiceConnectionsKubernetesUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
