import { Hono } from 'hono'
import {
  getApisAppsV1IndexHandler,
  getApisAppsV1ControllerrevisionsHandler,
  getApisAppsV1DaemonsetsHandler,
  getApisAppsV1DeploymentsHandler,
  getApisAppsV1NamespacesNamespaceControllerrevisionsHandler,
  postApisAppsV1NamespacesNamespaceControllerrevisionsHandler,
  deleteApisAppsV1NamespacesNamespaceControllerrevisionsHandler,
  getApisAppsV1NamespacesNamespaceControllerrevisionsNameHandler,
  putApisAppsV1NamespacesNamespaceControllerrevisionsNameHandler,
  deleteApisAppsV1NamespacesNamespaceControllerrevisionsNameHandler,
  patchApisAppsV1NamespacesNamespaceControllerrevisionsNameHandler,
  getApisAppsV1NamespacesNamespaceDaemonsetsHandler,
  postApisAppsV1NamespacesNamespaceDaemonsetsHandler,
  deleteApisAppsV1NamespacesNamespaceDaemonsetsHandler,
  getApisAppsV1NamespacesNamespaceDaemonsetsNameHandler,
  putApisAppsV1NamespacesNamespaceDaemonsetsNameHandler,
  deleteApisAppsV1NamespacesNamespaceDaemonsetsNameHandler,
  patchApisAppsV1NamespacesNamespaceDaemonsetsNameHandler,
  getApisAppsV1NamespacesNamespaceDaemonsetsNameStatusHandler,
  putApisAppsV1NamespacesNamespaceDaemonsetsNameStatusHandler,
  patchApisAppsV1NamespacesNamespaceDaemonsetsNameStatusHandler,
  getApisAppsV1NamespacesNamespaceDeploymentsHandler,
  postApisAppsV1NamespacesNamespaceDeploymentsHandler,
  deleteApisAppsV1NamespacesNamespaceDeploymentsHandler,
  getApisAppsV1NamespacesNamespaceDeploymentsNameHandler,
  putApisAppsV1NamespacesNamespaceDeploymentsNameHandler,
  deleteApisAppsV1NamespacesNamespaceDeploymentsNameHandler,
  patchApisAppsV1NamespacesNamespaceDeploymentsNameHandler,
  getApisAppsV1NamespacesNamespaceDeploymentsNameScaleHandler,
  putApisAppsV1NamespacesNamespaceDeploymentsNameScaleHandler,
  patchApisAppsV1NamespacesNamespaceDeploymentsNameScaleHandler,
  getApisAppsV1NamespacesNamespaceDeploymentsNameStatusHandler,
  putApisAppsV1NamespacesNamespaceDeploymentsNameStatusHandler,
  patchApisAppsV1NamespacesNamespaceDeploymentsNameStatusHandler,
  getApisAppsV1NamespacesNamespaceReplicasetsHandler,
  postApisAppsV1NamespacesNamespaceReplicasetsHandler,
  deleteApisAppsV1NamespacesNamespaceReplicasetsHandler,
  getApisAppsV1NamespacesNamespaceReplicasetsNameHandler,
  putApisAppsV1NamespacesNamespaceReplicasetsNameHandler,
  deleteApisAppsV1NamespacesNamespaceReplicasetsNameHandler,
  patchApisAppsV1NamespacesNamespaceReplicasetsNameHandler,
  getApisAppsV1NamespacesNamespaceReplicasetsNameScaleHandler,
  putApisAppsV1NamespacesNamespaceReplicasetsNameScaleHandler,
  patchApisAppsV1NamespacesNamespaceReplicasetsNameScaleHandler,
  getApisAppsV1NamespacesNamespaceReplicasetsNameStatusHandler,
  putApisAppsV1NamespacesNamespaceReplicasetsNameStatusHandler,
  patchApisAppsV1NamespacesNamespaceReplicasetsNameStatusHandler,
  getApisAppsV1NamespacesNamespaceStatefulsetsHandler,
  postApisAppsV1NamespacesNamespaceStatefulsetsHandler,
  deleteApisAppsV1NamespacesNamespaceStatefulsetsHandler,
  getApisAppsV1NamespacesNamespaceStatefulsetsNameHandler,
  putApisAppsV1NamespacesNamespaceStatefulsetsNameHandler,
  deleteApisAppsV1NamespacesNamespaceStatefulsetsNameHandler,
  patchApisAppsV1NamespacesNamespaceStatefulsetsNameHandler,
  getApisAppsV1NamespacesNamespaceStatefulsetsNameScaleHandler,
  putApisAppsV1NamespacesNamespaceStatefulsetsNameScaleHandler,
  patchApisAppsV1NamespacesNamespaceStatefulsetsNameScaleHandler,
  getApisAppsV1NamespacesNamespaceStatefulsetsNameStatusHandler,
  putApisAppsV1NamespacesNamespaceStatefulsetsNameStatusHandler,
  patchApisAppsV1NamespacesNamespaceStatefulsetsNameStatusHandler,
  getApisAppsV1ReplicasetsHandler,
  getApisAppsV1StatefulsetsHandler,
  getApisAppsV1WatchControllerrevisionsHandler,
  getApisAppsV1WatchDaemonsetsHandler,
  getApisAppsV1WatchDeploymentsHandler,
  getApisAppsV1WatchNamespacesNamespaceControllerrevisionsHandler,
  getApisAppsV1WatchNamespacesNamespaceControllerrevisionsNameHandler,
  getApisAppsV1WatchNamespacesNamespaceDaemonsetsHandler,
  getApisAppsV1WatchNamespacesNamespaceDaemonsetsNameHandler,
  getApisAppsV1WatchNamespacesNamespaceDeploymentsHandler,
  getApisAppsV1WatchNamespacesNamespaceDeploymentsNameHandler,
  getApisAppsV1WatchNamespacesNamespaceReplicasetsHandler,
  getApisAppsV1WatchNamespacesNamespaceReplicasetsNameHandler,
  getApisAppsV1WatchNamespacesNamespaceStatefulsetsHandler,
  getApisAppsV1WatchNamespacesNamespaceStatefulsetsNameHandler,
  getApisAppsV1WatchReplicasetsHandler,
  getApisAppsV1WatchStatefulsetsHandler,
} from '../routes'

export const apisHandler = new Hono()
  .get(
    '/apis/apps/v1/',
    getApisAppsV1IndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/apps/v1/controllerrevisions',
    getApisAppsV1ControllerrevisionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/apps/v1/daemonsets',
    getApisAppsV1DaemonsetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/apps/v1/deployments',
    getApisAppsV1DeploymentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/apps/v1/namespaces/:namespace/controllerrevisions',
    getApisAppsV1NamespacesNamespaceControllerrevisionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/apps/v1/namespaces/:namespace/controllerrevisions',
    postApisAppsV1NamespacesNamespaceControllerrevisionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/apps/v1/namespaces/:namespace/controllerrevisions',
    deleteApisAppsV1NamespacesNamespaceControllerrevisionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/apps/v1/namespaces/:namespace/controllerrevisions/:name',
    getApisAppsV1NamespacesNamespaceControllerrevisionsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/apps/v1/namespaces/:namespace/controllerrevisions/:name',
    putApisAppsV1NamespacesNamespaceControllerrevisionsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/apps/v1/namespaces/:namespace/controllerrevisions/:name',
    deleteApisAppsV1NamespacesNamespaceControllerrevisionsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/apps/v1/namespaces/:namespace/controllerrevisions/:name',
    patchApisAppsV1NamespacesNamespaceControllerrevisionsNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/apps/v1/namespaces/:namespace/daemonsets',
    getApisAppsV1NamespacesNamespaceDaemonsetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/apps/v1/namespaces/:namespace/daemonsets',
    postApisAppsV1NamespacesNamespaceDaemonsetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/apps/v1/namespaces/:namespace/daemonsets',
    deleteApisAppsV1NamespacesNamespaceDaemonsetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/apps/v1/namespaces/:namespace/daemonsets/:name',
    getApisAppsV1NamespacesNamespaceDaemonsetsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/apps/v1/namespaces/:namespace/daemonsets/:name',
    putApisAppsV1NamespacesNamespaceDaemonsetsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/apps/v1/namespaces/:namespace/daemonsets/:name',
    deleteApisAppsV1NamespacesNamespaceDaemonsetsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/apps/v1/namespaces/:namespace/daemonsets/:name',
    patchApisAppsV1NamespacesNamespaceDaemonsetsNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/apps/v1/namespaces/:namespace/daemonsets/:name/status',
    getApisAppsV1NamespacesNamespaceDaemonsetsNameStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/apps/v1/namespaces/:namespace/daemonsets/:name/status',
    putApisAppsV1NamespacesNamespaceDaemonsetsNameStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/apps/v1/namespaces/:namespace/daemonsets/:name/status',
    patchApisAppsV1NamespacesNamespaceDaemonsetsNameStatusHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/apps/v1/namespaces/:namespace/deployments',
    getApisAppsV1NamespacesNamespaceDeploymentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/apps/v1/namespaces/:namespace/deployments',
    postApisAppsV1NamespacesNamespaceDeploymentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/apps/v1/namespaces/:namespace/deployments',
    deleteApisAppsV1NamespacesNamespaceDeploymentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/apps/v1/namespaces/:namespace/deployments/:name',
    getApisAppsV1NamespacesNamespaceDeploymentsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/apps/v1/namespaces/:namespace/deployments/:name',
    putApisAppsV1NamespacesNamespaceDeploymentsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/apps/v1/namespaces/:namespace/deployments/:name',
    deleteApisAppsV1NamespacesNamespaceDeploymentsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/apps/v1/namespaces/:namespace/deployments/:name',
    patchApisAppsV1NamespacesNamespaceDeploymentsNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/apps/v1/namespaces/:namespace/deployments/:name/scale',
    getApisAppsV1NamespacesNamespaceDeploymentsNameScaleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/apps/v1/namespaces/:namespace/deployments/:name/scale',
    putApisAppsV1NamespacesNamespaceDeploymentsNameScaleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/apps/v1/namespaces/:namespace/deployments/:name/scale',
    patchApisAppsV1NamespacesNamespaceDeploymentsNameScaleHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/apps/v1/namespaces/:namespace/deployments/:name/status',
    getApisAppsV1NamespacesNamespaceDeploymentsNameStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/apps/v1/namespaces/:namespace/deployments/:name/status',
    putApisAppsV1NamespacesNamespaceDeploymentsNameStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/apps/v1/namespaces/:namespace/deployments/:name/status',
    patchApisAppsV1NamespacesNamespaceDeploymentsNameStatusHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/apps/v1/namespaces/:namespace/replicasets',
    getApisAppsV1NamespacesNamespaceReplicasetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/apps/v1/namespaces/:namespace/replicasets',
    postApisAppsV1NamespacesNamespaceReplicasetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/apps/v1/namespaces/:namespace/replicasets',
    deleteApisAppsV1NamespacesNamespaceReplicasetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/apps/v1/namespaces/:namespace/replicasets/:name',
    getApisAppsV1NamespacesNamespaceReplicasetsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/apps/v1/namespaces/:namespace/replicasets/:name',
    putApisAppsV1NamespacesNamespaceReplicasetsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/apps/v1/namespaces/:namespace/replicasets/:name',
    deleteApisAppsV1NamespacesNamespaceReplicasetsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/apps/v1/namespaces/:namespace/replicasets/:name',
    patchApisAppsV1NamespacesNamespaceReplicasetsNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/apps/v1/namespaces/:namespace/replicasets/:name/scale',
    getApisAppsV1NamespacesNamespaceReplicasetsNameScaleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/apps/v1/namespaces/:namespace/replicasets/:name/scale',
    putApisAppsV1NamespacesNamespaceReplicasetsNameScaleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/apps/v1/namespaces/:namespace/replicasets/:name/scale',
    patchApisAppsV1NamespacesNamespaceReplicasetsNameScaleHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/apps/v1/namespaces/:namespace/replicasets/:name/status',
    getApisAppsV1NamespacesNamespaceReplicasetsNameStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/apps/v1/namespaces/:namespace/replicasets/:name/status',
    putApisAppsV1NamespacesNamespaceReplicasetsNameStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/apps/v1/namespaces/:namespace/replicasets/:name/status',
    patchApisAppsV1NamespacesNamespaceReplicasetsNameStatusHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/apps/v1/namespaces/:namespace/statefulsets',
    getApisAppsV1NamespacesNamespaceStatefulsetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/apps/v1/namespaces/:namespace/statefulsets',
    postApisAppsV1NamespacesNamespaceStatefulsetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/apps/v1/namespaces/:namespace/statefulsets',
    deleteApisAppsV1NamespacesNamespaceStatefulsetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/apps/v1/namespaces/:namespace/statefulsets/:name',
    getApisAppsV1NamespacesNamespaceStatefulsetsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/apps/v1/namespaces/:namespace/statefulsets/:name',
    putApisAppsV1NamespacesNamespaceStatefulsetsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/apps/v1/namespaces/:namespace/statefulsets/:name',
    deleteApisAppsV1NamespacesNamespaceStatefulsetsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/apps/v1/namespaces/:namespace/statefulsets/:name',
    patchApisAppsV1NamespacesNamespaceStatefulsetsNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/apps/v1/namespaces/:namespace/statefulsets/:name/scale',
    getApisAppsV1NamespacesNamespaceStatefulsetsNameScaleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/apps/v1/namespaces/:namespace/statefulsets/:name/scale',
    putApisAppsV1NamespacesNamespaceStatefulsetsNameScaleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/apps/v1/namespaces/:namespace/statefulsets/:name/scale',
    patchApisAppsV1NamespacesNamespaceStatefulsetsNameScaleHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/apps/v1/namespaces/:namespace/statefulsets/:name/status',
    getApisAppsV1NamespacesNamespaceStatefulsetsNameStatusHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/apps/v1/namespaces/:namespace/statefulsets/:name/status',
    putApisAppsV1NamespacesNamespaceStatefulsetsNameStatusHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/apps/v1/namespaces/:namespace/statefulsets/:name/status',
    patchApisAppsV1NamespacesNamespaceStatefulsetsNameStatusHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/apps/v1/replicasets',
    getApisAppsV1ReplicasetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/apps/v1/statefulsets',
    getApisAppsV1StatefulsetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/apps/v1/watch/controllerrevisions',
    getApisAppsV1WatchControllerrevisionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/apps/v1/watch/daemonsets',
    getApisAppsV1WatchDaemonsetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/apps/v1/watch/deployments',
    getApisAppsV1WatchDeploymentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/apps/v1/watch/namespaces/:namespace/controllerrevisions',
    getApisAppsV1WatchNamespacesNamespaceControllerrevisionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/apps/v1/watch/namespaces/:namespace/controllerrevisions/:name',
    getApisAppsV1WatchNamespacesNamespaceControllerrevisionsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/apps/v1/watch/namespaces/:namespace/daemonsets',
    getApisAppsV1WatchNamespacesNamespaceDaemonsetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/apps/v1/watch/namespaces/:namespace/daemonsets/:name',
    getApisAppsV1WatchNamespacesNamespaceDaemonsetsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/apps/v1/watch/namespaces/:namespace/deployments',
    getApisAppsV1WatchNamespacesNamespaceDeploymentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/apps/v1/watch/namespaces/:namespace/deployments/:name',
    getApisAppsV1WatchNamespacesNamespaceDeploymentsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/apps/v1/watch/namespaces/:namespace/replicasets',
    getApisAppsV1WatchNamespacesNamespaceReplicasetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/apps/v1/watch/namespaces/:namespace/replicasets/:name',
    getApisAppsV1WatchNamespacesNamespaceReplicasetsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/apps/v1/watch/namespaces/:namespace/statefulsets',
    getApisAppsV1WatchNamespacesNamespaceStatefulsetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/apps/v1/watch/namespaces/:namespace/statefulsets/:name',
    getApisAppsV1WatchNamespacesNamespaceStatefulsetsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/apps/v1/watch/replicasets',
    getApisAppsV1WatchReplicasetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/apps/v1/watch/statefulsets',
    getApisAppsV1WatchStatefulsetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
