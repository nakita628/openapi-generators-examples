import { Hono } from 'hono'
import {
  getEndpointsHandler,
  postEndpointsHandler,
  deleteEndpointsHandler,
  getEndpointsIdHandler,
  putEndpointsIdHandler,
  deleteEndpointsIdHandler,
  putEndpointsIdAssociationHandler,
  postEndpointsIdDockerV2BrowsePutHandler,
  getEndpointsIdDockerhubRegistryIdHandler,
  postEndpointsIdEdgeJobsJobIDLogsHandler,
  getEndpointsIdEdgeStacksStackIdHandler,
  getEndpointsIdEdgeStatusHandler,
  putEndpointsIdForceupdateserviceHandler,
  getEndpointsIdKubernetesHelmHandler,
  postEndpointsIdKubernetesHelmHandler,
  getEndpointsIdKubernetesHelmReleaseHandler,
  deleteEndpointsIdKubernetesHelmReleaseHandler,
  getEndpointsIdKubernetesHelmReleaseHistoryHandler,
  postEndpointsIdKubernetesHelmReleaseRollbackHandler,
  getEndpointsIdRegistriesHandler,
  putEndpointsIdRegistriesRegistryIdHandler,
  putEndpointsIdSettingsHandler,
  postEndpointsIdSnapshotHandler,
  postEndpointsDeleteHandler,
  postEndpointsGlobalKeyHandler,
  putEndpointsRelationsHandler,
  postEndpointsSnapshotHandler,
  getEndpointsSummaryHandler,
} from '../routes'

export const endpointsHandler = new Hono()
  .get(
    '/endpoints',
    getEndpointsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/endpoints',
    postEndpointsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/endpoints',
    deleteEndpointsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/:id',
    getEndpointsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/endpoints/:id',
    putEndpointsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/endpoints/:id',
    deleteEndpointsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/endpoints/:id/association',
    putEndpointsIdAssociationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/endpoints/:id/docker/v2/browse/put',
    postEndpointsIdDockerV2BrowsePutHandler(async (c, { param, query, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/:id/dockerhub/:registryId',
    getEndpointsIdDockerhubRegistryIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/endpoints/:id/edge/jobs/:jobID/logs',
    postEndpointsIdEdgeJobsJobIDLogsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/:id/edge/stacks/:stackId',
    getEndpointsIdEdgeStacksStackIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/:id/edge/status',
    getEndpointsIdEdgeStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/endpoints/:id/forceupdateservice',
    putEndpointsIdForceupdateserviceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/:id/kubernetes/helm',
    getEndpointsIdKubernetesHelmHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/endpoints/:id/kubernetes/helm',
    postEndpointsIdKubernetesHelmHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/:id/kubernetes/helm/:release',
    getEndpointsIdKubernetesHelmReleaseHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/endpoints/:id/kubernetes/helm/:release',
    deleteEndpointsIdKubernetesHelmReleaseHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/:id/kubernetes/helm/:release/history',
    getEndpointsIdKubernetesHelmReleaseHistoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/endpoints/:id/kubernetes/helm/:release/rollback',
    postEndpointsIdKubernetesHelmReleaseRollbackHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/:id/registries',
    getEndpointsIdRegistriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/endpoints/:id/registries/:registryId',
    putEndpointsIdRegistriesRegistryIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/endpoints/:id/settings',
    putEndpointsIdSettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/endpoints/:id/snapshot',
    postEndpointsIdSnapshotHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/endpoints/delete',
    postEndpointsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/endpoints/global-key',
    postEndpointsGlobalKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/endpoints/relations',
    putEndpointsRelationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/endpoints/snapshot',
    postEndpointsSnapshotHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/endpoints/summary',
    getEndpointsSummaryHandler(async (c) => { throw new Error('Not implemented') }),
  )
