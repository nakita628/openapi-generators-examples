import { Hono } from 'hono'
import {
  getApiV1IndexHandler,
  getApiV1ComponentstatusesHandler,
  getApiV1ComponentstatusesNameHandler,
  getApiV1ConfigmapsHandler,
  getApiV1EndpointsHandler,
  getApiV1EventsHandler,
  getApiV1LimitrangesHandler,
  getApiV1NamespacesHandler,
  postApiV1NamespacesHandler,
  postApiV1NamespacesNamespaceBindingsHandler,
  getApiV1NamespacesNamespaceConfigmapsHandler,
  postApiV1NamespacesNamespaceConfigmapsHandler,
  deleteApiV1NamespacesNamespaceConfigmapsHandler,
  getApiV1NamespacesNamespaceConfigmapsNameHandler,
  putApiV1NamespacesNamespaceConfigmapsNameHandler,
  deleteApiV1NamespacesNamespaceConfigmapsNameHandler,
  patchApiV1NamespacesNamespaceConfigmapsNameHandler,
  getApiV1NamespacesNamespaceEndpointsHandler,
  postApiV1NamespacesNamespaceEndpointsHandler,
  deleteApiV1NamespacesNamespaceEndpointsHandler,
  getApiV1NamespacesNamespaceEndpointsNameHandler,
  putApiV1NamespacesNamespaceEndpointsNameHandler,
  deleteApiV1NamespacesNamespaceEndpointsNameHandler,
  patchApiV1NamespacesNamespaceEndpointsNameHandler,
  getApiV1NamespacesNamespaceEventsHandler,
  postApiV1NamespacesNamespaceEventsHandler,
  deleteApiV1NamespacesNamespaceEventsHandler,
  getApiV1NamespacesNamespaceEventsNameHandler,
  putApiV1NamespacesNamespaceEventsNameHandler,
  deleteApiV1NamespacesNamespaceEventsNameHandler,
  patchApiV1NamespacesNamespaceEventsNameHandler,
  getApiV1NamespacesNamespaceLimitrangesHandler,
  postApiV1NamespacesNamespaceLimitrangesHandler,
  deleteApiV1NamespacesNamespaceLimitrangesHandler,
  getApiV1NamespacesNamespaceLimitrangesNameHandler,
  putApiV1NamespacesNamespaceLimitrangesNameHandler,
  deleteApiV1NamespacesNamespaceLimitrangesNameHandler,
  patchApiV1NamespacesNamespaceLimitrangesNameHandler,
  getApiV1NamespacesNamespacePersistentvolumeclaimsHandler,
  postApiV1NamespacesNamespacePersistentvolumeclaimsHandler,
  deleteApiV1NamespacesNamespacePersistentvolumeclaimsHandler,
  getApiV1NamespacesNamespacePersistentvolumeclaimsNameHandler,
  putApiV1NamespacesNamespacePersistentvolumeclaimsNameHandler,
  deleteApiV1NamespacesNamespacePersistentvolumeclaimsNameHandler,
  patchApiV1NamespacesNamespacePersistentvolumeclaimsNameHandler,
  getApiV1NamespacesNamespacePersistentvolumeclaimsNameStatusHandler,
  putApiV1NamespacesNamespacePersistentvolumeclaimsNameStatusHandler,
  patchApiV1NamespacesNamespacePersistentvolumeclaimsNameStatusHandler,
  getApiV1NamespacesNamespacePodsHandler,
  postApiV1NamespacesNamespacePodsHandler,
  deleteApiV1NamespacesNamespacePodsHandler,
  getApiV1NamespacesNamespacePodsNameHandler,
  putApiV1NamespacesNamespacePodsNameHandler,
  deleteApiV1NamespacesNamespacePodsNameHandler,
  patchApiV1NamespacesNamespacePodsNameHandler,
  getApiV1NamespacesNamespacePodsNameAttachHandler,
  postApiV1NamespacesNamespacePodsNameAttachHandler,
  postApiV1NamespacesNamespacePodsNameBindingHandler,
  getApiV1NamespacesNamespacePodsNameDynamicHandler,
  putApiV1NamespacesNamespacePodsNameDynamicHandler,
  patchApiV1NamespacesNamespacePodsNameDynamicHandler,
  getApiV1NamespacesNamespacePodsNameEphemeralcontainersHandler,
  putApiV1NamespacesNamespacePodsNameEphemeralcontainersHandler,
  patchApiV1NamespacesNamespacePodsNameEphemeralcontainersHandler,
  postApiV1NamespacesNamespacePodsNameEvictionHandler,
  getApiV1NamespacesNamespacePodsNameExecHandler,
  postApiV1NamespacesNamespacePodsNameExecHandler,
  getApiV1NamespacesNamespacePodsNameLogHandler,
  getApiV1NamespacesNamespacePodsNamePortforwardHandler,
  postApiV1NamespacesNamespacePodsNamePortforwardHandler,
  getApiV1NamespacesNamespacePodsNameProxyHandler,
  putApiV1NamespacesNamespacePodsNameProxyHandler,
  postApiV1NamespacesNamespacePodsNameProxyHandler,
  deleteApiV1NamespacesNamespacePodsNameProxyHandler,
  optionsApiV1NamespacesNamespacePodsNameProxyHandler,
  headApiV1NamespacesNamespacePodsNameProxyHandler,
  patchApiV1NamespacesNamespacePodsNameProxyHandler,
  getApiV1NamespacesNamespacePodsNameProxyPathHandler,
  putApiV1NamespacesNamespacePodsNameProxyPathHandler,
  postApiV1NamespacesNamespacePodsNameProxyPathHandler,
  deleteApiV1NamespacesNamespacePodsNameProxyPathHandler,
  optionsApiV1NamespacesNamespacePodsNameProxyPathHandler,
  headApiV1NamespacesNamespacePodsNameProxyPathHandler,
  patchApiV1NamespacesNamespacePodsNameProxyPathHandler,
  getApiV1NamespacesNamespacePodsNameResizeHandler,
  putApiV1NamespacesNamespacePodsNameResizeHandler,
  patchApiV1NamespacesNamespacePodsNameResizeHandler,
  getApiV1NamespacesNamespacePodsNameStatusHandler,
  putApiV1NamespacesNamespacePodsNameStatusHandler,
  patchApiV1NamespacesNamespacePodsNameStatusHandler,
  getApiV1NamespacesNamespacePodtemplatesHandler,
  postApiV1NamespacesNamespacePodtemplatesHandler,
  deleteApiV1NamespacesNamespacePodtemplatesHandler,
  getApiV1NamespacesNamespacePodtemplatesNameHandler,
  putApiV1NamespacesNamespacePodtemplatesNameHandler,
  deleteApiV1NamespacesNamespacePodtemplatesNameHandler,
  patchApiV1NamespacesNamespacePodtemplatesNameHandler,
  getApiV1NamespacesNamespaceReplicationcontrollersHandler,
  postApiV1NamespacesNamespaceReplicationcontrollersHandler,
  deleteApiV1NamespacesNamespaceReplicationcontrollersHandler,
  getApiV1NamespacesNamespaceReplicationcontrollersNameHandler,
  putApiV1NamespacesNamespaceReplicationcontrollersNameHandler,
  deleteApiV1NamespacesNamespaceReplicationcontrollersNameHandler,
  patchApiV1NamespacesNamespaceReplicationcontrollersNameHandler,
  getApiV1NamespacesNamespaceReplicationcontrollersNameScaleHandler,
  putApiV1NamespacesNamespaceReplicationcontrollersNameScaleHandler,
  patchApiV1NamespacesNamespaceReplicationcontrollersNameScaleHandler,
  getApiV1NamespacesNamespaceReplicationcontrollersNameStatusHandler,
  putApiV1NamespacesNamespaceReplicationcontrollersNameStatusHandler,
  patchApiV1NamespacesNamespaceReplicationcontrollersNameStatusHandler,
  getApiV1NamespacesNamespaceResourcequotasHandler,
  postApiV1NamespacesNamespaceResourcequotasHandler,
  deleteApiV1NamespacesNamespaceResourcequotasHandler,
  getApiV1NamespacesNamespaceResourcequotasNameHandler,
  putApiV1NamespacesNamespaceResourcequotasNameHandler,
  deleteApiV1NamespacesNamespaceResourcequotasNameHandler,
  patchApiV1NamespacesNamespaceResourcequotasNameHandler,
  getApiV1NamespacesNamespaceResourcequotasNameStatusHandler,
  putApiV1NamespacesNamespaceResourcequotasNameStatusHandler,
  patchApiV1NamespacesNamespaceResourcequotasNameStatusHandler,
  getApiV1NamespacesNamespaceSecretsHandler,
  postApiV1NamespacesNamespaceSecretsHandler,
  deleteApiV1NamespacesNamespaceSecretsHandler,
  getApiV1NamespacesNamespaceSecretsNameHandler,
  putApiV1NamespacesNamespaceSecretsNameHandler,
  deleteApiV1NamespacesNamespaceSecretsNameHandler,
  patchApiV1NamespacesNamespaceSecretsNameHandler,
  getApiV1NamespacesNamespaceServiceaccountsHandler,
  postApiV1NamespacesNamespaceServiceaccountsHandler,
  deleteApiV1NamespacesNamespaceServiceaccountsHandler,
  getApiV1NamespacesNamespaceServiceaccountsNameHandler,
  putApiV1NamespacesNamespaceServiceaccountsNameHandler,
  deleteApiV1NamespacesNamespaceServiceaccountsNameHandler,
  patchApiV1NamespacesNamespaceServiceaccountsNameHandler,
  postApiV1NamespacesNamespaceServiceaccountsNameTokenHandler,
  getApiV1NamespacesNamespaceServicesHandler,
  postApiV1NamespacesNamespaceServicesHandler,
  deleteApiV1NamespacesNamespaceServicesHandler,
  getApiV1NamespacesNamespaceServicesNameHandler,
  putApiV1NamespacesNamespaceServicesNameHandler,
  deleteApiV1NamespacesNamespaceServicesNameHandler,
  patchApiV1NamespacesNamespaceServicesNameHandler,
  getApiV1NamespacesNamespaceServicesNameProxyHandler,
  putApiV1NamespacesNamespaceServicesNameProxyHandler,
  postApiV1NamespacesNamespaceServicesNameProxyHandler,
  deleteApiV1NamespacesNamespaceServicesNameProxyHandler,
  optionsApiV1NamespacesNamespaceServicesNameProxyHandler,
  headApiV1NamespacesNamespaceServicesNameProxyHandler,
  patchApiV1NamespacesNamespaceServicesNameProxyHandler,
  getApiV1NamespacesNamespaceServicesNameProxyPathHandler,
  putApiV1NamespacesNamespaceServicesNameProxyPathHandler,
  postApiV1NamespacesNamespaceServicesNameProxyPathHandler,
  deleteApiV1NamespacesNamespaceServicesNameProxyPathHandler,
  optionsApiV1NamespacesNamespaceServicesNameProxyPathHandler,
  headApiV1NamespacesNamespaceServicesNameProxyPathHandler,
  patchApiV1NamespacesNamespaceServicesNameProxyPathHandler,
  getApiV1NamespacesNamespaceServicesNameStatusHandler,
  putApiV1NamespacesNamespaceServicesNameStatusHandler,
  patchApiV1NamespacesNamespaceServicesNameStatusHandler,
  getApiV1NamespacesNameHandler,
  putApiV1NamespacesNameHandler,
  deleteApiV1NamespacesNameHandler,
  patchApiV1NamespacesNameHandler,
  putApiV1NamespacesNameFinalizeHandler,
  getApiV1NamespacesNameStatusHandler,
  putApiV1NamespacesNameStatusHandler,
  patchApiV1NamespacesNameStatusHandler,
  getApiV1NodesHandler,
  postApiV1NodesHandler,
  deleteApiV1NodesHandler,
  getApiV1NodesNameHandler,
  putApiV1NodesNameHandler,
  deleteApiV1NodesNameHandler,
  patchApiV1NodesNameHandler,
  getApiV1NodesNameProxyHandler,
  putApiV1NodesNameProxyHandler,
  postApiV1NodesNameProxyHandler,
  deleteApiV1NodesNameProxyHandler,
  optionsApiV1NodesNameProxyHandler,
  headApiV1NodesNameProxyHandler,
  patchApiV1NodesNameProxyHandler,
  getApiV1NodesNameProxyPathHandler,
  putApiV1NodesNameProxyPathHandler,
  postApiV1NodesNameProxyPathHandler,
  deleteApiV1NodesNameProxyPathHandler,
  optionsApiV1NodesNameProxyPathHandler,
  headApiV1NodesNameProxyPathHandler,
  patchApiV1NodesNameProxyPathHandler,
  getApiV1NodesNameStatusHandler,
  putApiV1NodesNameStatusHandler,
  patchApiV1NodesNameStatusHandler,
  getApiV1PersistentvolumeclaimsHandler,
  getApiV1PersistentvolumesHandler,
  postApiV1PersistentvolumesHandler,
  deleteApiV1PersistentvolumesHandler,
  getApiV1PersistentvolumesNameHandler,
  putApiV1PersistentvolumesNameHandler,
  deleteApiV1PersistentvolumesNameHandler,
  patchApiV1PersistentvolumesNameHandler,
  getApiV1PersistentvolumesNameStatusHandler,
  putApiV1PersistentvolumesNameStatusHandler,
  patchApiV1PersistentvolumesNameStatusHandler,
  getApiV1PodsHandler,
  getApiV1PodtemplatesHandler,
  getApiV1ReplicationcontrollersHandler,
  getApiV1ResourcequotasHandler,
  getApiV1SecretsHandler,
  getApiV1ServiceaccountsHandler,
  getApiV1ServicesHandler,
  getApiV1WatchConfigmapsHandler,
  getApiV1WatchEndpointsHandler,
  getApiV1WatchEventsHandler,
  getApiV1WatchLimitrangesHandler,
  getApiV1WatchNamespacesHandler,
  getApiV1WatchNamespacesNamespaceConfigmapsHandler,
  getApiV1WatchNamespacesNamespaceConfigmapsNameHandler,
  getApiV1WatchNamespacesNamespaceEndpointsHandler,
  getApiV1WatchNamespacesNamespaceEndpointsNameHandler,
  getApiV1WatchNamespacesNamespaceEventsHandler,
  getApiV1WatchNamespacesNamespaceEventsNameHandler,
  getApiV1WatchNamespacesNamespaceLimitrangesHandler,
  getApiV1WatchNamespacesNamespaceLimitrangesNameHandler,
  getApiV1WatchNamespacesNamespacePersistentvolumeclaimsHandler,
  getApiV1WatchNamespacesNamespacePersistentvolumeclaimsNameHandler,
  getApiV1WatchNamespacesNamespacePodsHandler,
  getApiV1WatchNamespacesNamespacePodsNameHandler,
  getApiV1WatchNamespacesNamespacePodtemplatesHandler,
  getApiV1WatchNamespacesNamespacePodtemplatesNameHandler,
  getApiV1WatchNamespacesNamespaceReplicationcontrollersHandler,
  getApiV1WatchNamespacesNamespaceReplicationcontrollersNameHandler,
  getApiV1WatchNamespacesNamespaceResourcequotasHandler,
  getApiV1WatchNamespacesNamespaceResourcequotasNameHandler,
  getApiV1WatchNamespacesNamespaceSecretsHandler,
  getApiV1WatchNamespacesNamespaceSecretsNameHandler,
  getApiV1WatchNamespacesNamespaceServiceaccountsHandler,
  getApiV1WatchNamespacesNamespaceServiceaccountsNameHandler,
  getApiV1WatchNamespacesNamespaceServicesHandler,
  getApiV1WatchNamespacesNamespaceServicesNameHandler,
  getApiV1WatchNamespacesNameHandler,
  getApiV1WatchNodesHandler,
  getApiV1WatchNodesNameHandler,
  getApiV1WatchPersistentvolumeclaimsHandler,
  getApiV1WatchPersistentvolumesHandler,
  getApiV1WatchPersistentvolumesNameHandler,
  getApiV1WatchPodsHandler,
  getApiV1WatchPodtemplatesHandler,
  getApiV1WatchReplicationcontrollersHandler,
  getApiV1WatchResourcequotasHandler,
  getApiV1WatchSecretsHandler,
  getApiV1WatchServiceaccountsHandler,
  getApiV1WatchServicesHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/',
    getApiV1IndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/componentstatuses',
    getApiV1ComponentstatusesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/componentstatuses/:name',
    getApiV1ComponentstatusesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/configmaps',
    getApiV1ConfigmapsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/endpoints',
    getApiV1EndpointsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/events',
    getApiV1EventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/limitranges',
    getApiV1LimitrangesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces',
    getApiV1NamespacesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces',
    postApiV1NamespacesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/bindings',
    postApiV1NamespacesNamespaceBindingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/configmaps',
    getApiV1NamespacesNamespaceConfigmapsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/configmaps',
    postApiV1NamespacesNamespaceConfigmapsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/namespaces/:namespace/configmaps',
    deleteApiV1NamespacesNamespaceConfigmapsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/configmaps/:name',
    getApiV1NamespacesNamespaceConfigmapsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/namespaces/:namespace/configmaps/:name',
    putApiV1NamespacesNamespaceConfigmapsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/namespaces/:namespace/configmaps/:name',
    deleteApiV1NamespacesNamespaceConfigmapsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/namespaces/:namespace/configmaps/:name',
    patchApiV1NamespacesNamespaceConfigmapsNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/endpoints',
    getApiV1NamespacesNamespaceEndpointsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/endpoints',
    postApiV1NamespacesNamespaceEndpointsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/namespaces/:namespace/endpoints',
    deleteApiV1NamespacesNamespaceEndpointsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/endpoints/:name',
    getApiV1NamespacesNamespaceEndpointsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/namespaces/:namespace/endpoints/:name',
    putApiV1NamespacesNamespaceEndpointsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/namespaces/:namespace/endpoints/:name',
    deleteApiV1NamespacesNamespaceEndpointsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/namespaces/:namespace/endpoints/:name',
    patchApiV1NamespacesNamespaceEndpointsNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/events',
    getApiV1NamespacesNamespaceEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/events',
    postApiV1NamespacesNamespaceEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/namespaces/:namespace/events',
    deleteApiV1NamespacesNamespaceEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/events/:name',
    getApiV1NamespacesNamespaceEventsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/namespaces/:namespace/events/:name',
    putApiV1NamespacesNamespaceEventsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/namespaces/:namespace/events/:name',
    deleteApiV1NamespacesNamespaceEventsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/namespaces/:namespace/events/:name',
    patchApiV1NamespacesNamespaceEventsNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/limitranges',
    getApiV1NamespacesNamespaceLimitrangesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/limitranges',
    postApiV1NamespacesNamespaceLimitrangesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/namespaces/:namespace/limitranges',
    deleteApiV1NamespacesNamespaceLimitrangesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/limitranges/:name',
    getApiV1NamespacesNamespaceLimitrangesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/namespaces/:namespace/limitranges/:name',
    putApiV1NamespacesNamespaceLimitrangesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/namespaces/:namespace/limitranges/:name',
    deleteApiV1NamespacesNamespaceLimitrangesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/namespaces/:namespace/limitranges/:name',
    patchApiV1NamespacesNamespaceLimitrangesNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/persistentvolumeclaims',
    getApiV1NamespacesNamespacePersistentvolumeclaimsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/persistentvolumeclaims',
    postApiV1NamespacesNamespacePersistentvolumeclaimsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/namespaces/:namespace/persistentvolumeclaims',
    deleteApiV1NamespacesNamespacePersistentvolumeclaimsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/persistentvolumeclaims/:name',
    getApiV1NamespacesNamespacePersistentvolumeclaimsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/namespaces/:namespace/persistentvolumeclaims/:name',
    putApiV1NamespacesNamespacePersistentvolumeclaimsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/namespaces/:namespace/persistentvolumeclaims/:name',
    deleteApiV1NamespacesNamespacePersistentvolumeclaimsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v1/namespaces/:namespace/persistentvolumeclaims/:name',
    patchApiV1NamespacesNamespacePersistentvolumeclaimsNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/namespaces/:namespace/persistentvolumeclaims/:name/status',
    getApiV1NamespacesNamespacePersistentvolumeclaimsNameStatusHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/v1/namespaces/:namespace/persistentvolumeclaims/:name/status',
    putApiV1NamespacesNamespacePersistentvolumeclaimsNameStatusHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v1/namespaces/:namespace/persistentvolumeclaims/:name/status',
    patchApiV1NamespacesNamespacePersistentvolumeclaimsNameStatusHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/namespaces/:namespace/pods',
    getApiV1NamespacesNamespacePodsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/pods',
    postApiV1NamespacesNamespacePodsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/namespaces/:namespace/pods',
    deleteApiV1NamespacesNamespacePodsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/pods/:name',
    getApiV1NamespacesNamespacePodsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/namespaces/:namespace/pods/:name',
    putApiV1NamespacesNamespacePodsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/namespaces/:namespace/pods/:name',
    deleteApiV1NamespacesNamespacePodsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/namespaces/:namespace/pods/:name',
    patchApiV1NamespacesNamespacePodsNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/pods/:name/attach',
    getApiV1NamespacesNamespacePodsNameAttachHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/pods/:name/attach',
    postApiV1NamespacesNamespacePodsNameAttachHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/pods/:name/binding',
    postApiV1NamespacesNamespacePodsNameBindingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/pods/:name/dynamic',
    getApiV1NamespacesNamespacePodsNameDynamicHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/namespaces/:namespace/pods/:name/dynamic',
    putApiV1NamespacesNamespacePodsNameDynamicHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/namespaces/:namespace/pods/:name/dynamic',
    patchApiV1NamespacesNamespacePodsNameDynamicHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/pods/:name/ephemeralcontainers',
    getApiV1NamespacesNamespacePodsNameEphemeralcontainersHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/v1/namespaces/:namespace/pods/:name/ephemeralcontainers',
    putApiV1NamespacesNamespacePodsNameEphemeralcontainersHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v1/namespaces/:namespace/pods/:name/ephemeralcontainers',
    patchApiV1NamespacesNamespacePodsNameEphemeralcontainersHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/namespaces/:namespace/pods/:name/eviction',
    postApiV1NamespacesNamespacePodsNameEvictionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/pods/:name/exec',
    getApiV1NamespacesNamespacePodsNameExecHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/pods/:name/exec',
    postApiV1NamespacesNamespacePodsNameExecHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/pods/:name/log',
    getApiV1NamespacesNamespacePodsNameLogHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/pods/:name/portforward',
    getApiV1NamespacesNamespacePodsNamePortforwardHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/pods/:name/portforward',
    postApiV1NamespacesNamespacePodsNamePortforwardHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/pods/:name/proxy',
    getApiV1NamespacesNamespacePodsNameProxyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/namespaces/:namespace/pods/:name/proxy',
    putApiV1NamespacesNamespacePodsNameProxyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/pods/:name/proxy',
    postApiV1NamespacesNamespacePodsNameProxyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/namespaces/:namespace/pods/:name/proxy',
    deleteApiV1NamespacesNamespacePodsNameProxyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/api/v1/namespaces/:namespace/pods/:name/proxy',
    optionsApiV1NamespacesNamespacePodsNameProxyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/api/v1/namespaces/:namespace/pods/:name/proxy',
    headApiV1NamespacesNamespacePodsNameProxyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/namespaces/:namespace/pods/:name/proxy',
    patchApiV1NamespacesNamespacePodsNameProxyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/pods/:name/proxy/:path',
    getApiV1NamespacesNamespacePodsNameProxyPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/namespaces/:namespace/pods/:name/proxy/:path',
    putApiV1NamespacesNamespacePodsNameProxyPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/pods/:name/proxy/:path',
    postApiV1NamespacesNamespacePodsNameProxyPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/namespaces/:namespace/pods/:name/proxy/:path',
    deleteApiV1NamespacesNamespacePodsNameProxyPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/api/v1/namespaces/:namespace/pods/:name/proxy/:path',
    optionsApiV1NamespacesNamespacePodsNameProxyPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/api/v1/namespaces/:namespace/pods/:name/proxy/:path',
    headApiV1NamespacesNamespacePodsNameProxyPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/namespaces/:namespace/pods/:name/proxy/:path',
    patchApiV1NamespacesNamespacePodsNameProxyPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/pods/:name/resize',
    getApiV1NamespacesNamespacePodsNameResizeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/namespaces/:namespace/pods/:name/resize',
    putApiV1NamespacesNamespacePodsNameResizeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/namespaces/:namespace/pods/:name/resize',
    patchApiV1NamespacesNamespacePodsNameResizeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/pods/:name/status',
    getApiV1NamespacesNamespacePodsNameStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/namespaces/:namespace/pods/:name/status',
    putApiV1NamespacesNamespacePodsNameStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/namespaces/:namespace/pods/:name/status',
    patchApiV1NamespacesNamespacePodsNameStatusHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/podtemplates',
    getApiV1NamespacesNamespacePodtemplatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/podtemplates',
    postApiV1NamespacesNamespacePodtemplatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/namespaces/:namespace/podtemplates',
    deleteApiV1NamespacesNamespacePodtemplatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/podtemplates/:name',
    getApiV1NamespacesNamespacePodtemplatesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/namespaces/:namespace/podtemplates/:name',
    putApiV1NamespacesNamespacePodtemplatesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/namespaces/:namespace/podtemplates/:name',
    deleteApiV1NamespacesNamespacePodtemplatesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/namespaces/:namespace/podtemplates/:name',
    patchApiV1NamespacesNamespacePodtemplatesNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/replicationcontrollers',
    getApiV1NamespacesNamespaceReplicationcontrollersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/replicationcontrollers',
    postApiV1NamespacesNamespaceReplicationcontrollersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/namespaces/:namespace/replicationcontrollers',
    deleteApiV1NamespacesNamespaceReplicationcontrollersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/replicationcontrollers/:name',
    getApiV1NamespacesNamespaceReplicationcontrollersNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/namespaces/:namespace/replicationcontrollers/:name',
    putApiV1NamespacesNamespaceReplicationcontrollersNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/namespaces/:namespace/replicationcontrollers/:name',
    deleteApiV1NamespacesNamespaceReplicationcontrollersNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v1/namespaces/:namespace/replicationcontrollers/:name',
    patchApiV1NamespacesNamespaceReplicationcontrollersNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/namespaces/:namespace/replicationcontrollers/:name/scale',
    getApiV1NamespacesNamespaceReplicationcontrollersNameScaleHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/v1/namespaces/:namespace/replicationcontrollers/:name/scale',
    putApiV1NamespacesNamespaceReplicationcontrollersNameScaleHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v1/namespaces/:namespace/replicationcontrollers/:name/scale',
    patchApiV1NamespacesNamespaceReplicationcontrollersNameScaleHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/namespaces/:namespace/replicationcontrollers/:name/status',
    getApiV1NamespacesNamespaceReplicationcontrollersNameStatusHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/api/v1/namespaces/:namespace/replicationcontrollers/:name/status',
    putApiV1NamespacesNamespaceReplicationcontrollersNameStatusHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/api/v1/namespaces/:namespace/replicationcontrollers/:name/status',
    patchApiV1NamespacesNamespaceReplicationcontrollersNameStatusHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/namespaces/:namespace/resourcequotas',
    getApiV1NamespacesNamespaceResourcequotasHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/resourcequotas',
    postApiV1NamespacesNamespaceResourcequotasHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/namespaces/:namespace/resourcequotas',
    deleteApiV1NamespacesNamespaceResourcequotasHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/resourcequotas/:name',
    getApiV1NamespacesNamespaceResourcequotasNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/namespaces/:namespace/resourcequotas/:name',
    putApiV1NamespacesNamespaceResourcequotasNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/namespaces/:namespace/resourcequotas/:name',
    deleteApiV1NamespacesNamespaceResourcequotasNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/namespaces/:namespace/resourcequotas/:name',
    patchApiV1NamespacesNamespaceResourcequotasNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/resourcequotas/:name/status',
    getApiV1NamespacesNamespaceResourcequotasNameStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/namespaces/:namespace/resourcequotas/:name/status',
    putApiV1NamespacesNamespaceResourcequotasNameStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/namespaces/:namespace/resourcequotas/:name/status',
    patchApiV1NamespacesNamespaceResourcequotasNameStatusHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/namespaces/:namespace/secrets',
    getApiV1NamespacesNamespaceSecretsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/secrets',
    postApiV1NamespacesNamespaceSecretsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/namespaces/:namespace/secrets',
    deleteApiV1NamespacesNamespaceSecretsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/secrets/:name',
    getApiV1NamespacesNamespaceSecretsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/namespaces/:namespace/secrets/:name',
    putApiV1NamespacesNamespaceSecretsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/namespaces/:namespace/secrets/:name',
    deleteApiV1NamespacesNamespaceSecretsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/namespaces/:namespace/secrets/:name',
    patchApiV1NamespacesNamespaceSecretsNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/serviceaccounts',
    getApiV1NamespacesNamespaceServiceaccountsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/serviceaccounts',
    postApiV1NamespacesNamespaceServiceaccountsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/namespaces/:namespace/serviceaccounts',
    deleteApiV1NamespacesNamespaceServiceaccountsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/serviceaccounts/:name',
    getApiV1NamespacesNamespaceServiceaccountsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/namespaces/:namespace/serviceaccounts/:name',
    putApiV1NamespacesNamespaceServiceaccountsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/namespaces/:namespace/serviceaccounts/:name',
    deleteApiV1NamespacesNamespaceServiceaccountsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/namespaces/:namespace/serviceaccounts/:name',
    patchApiV1NamespacesNamespaceServiceaccountsNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/namespaces/:namespace/serviceaccounts/:name/token',
    postApiV1NamespacesNamespaceServiceaccountsNameTokenHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/services',
    getApiV1NamespacesNamespaceServicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/services',
    postApiV1NamespacesNamespaceServicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/namespaces/:namespace/services',
    deleteApiV1NamespacesNamespaceServicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/services/:name',
    getApiV1NamespacesNamespaceServicesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/namespaces/:namespace/services/:name',
    putApiV1NamespacesNamespaceServicesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/namespaces/:namespace/services/:name',
    deleteApiV1NamespacesNamespaceServicesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/namespaces/:namespace/services/:name',
    patchApiV1NamespacesNamespaceServicesNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/services/:name/proxy',
    getApiV1NamespacesNamespaceServicesNameProxyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/namespaces/:namespace/services/:name/proxy',
    putApiV1NamespacesNamespaceServicesNameProxyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/services/:name/proxy',
    postApiV1NamespacesNamespaceServicesNameProxyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/namespaces/:namespace/services/:name/proxy',
    deleteApiV1NamespacesNamespaceServicesNameProxyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/api/v1/namespaces/:namespace/services/:name/proxy',
    optionsApiV1NamespacesNamespaceServicesNameProxyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/api/v1/namespaces/:namespace/services/:name/proxy',
    headApiV1NamespacesNamespaceServicesNameProxyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/namespaces/:namespace/services/:name/proxy',
    patchApiV1NamespacesNamespaceServicesNameProxyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/services/:name/proxy/:path',
    getApiV1NamespacesNamespaceServicesNameProxyPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/namespaces/:namespace/services/:name/proxy/:path',
    putApiV1NamespacesNamespaceServicesNameProxyPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/namespaces/:namespace/services/:name/proxy/:path',
    postApiV1NamespacesNamespaceServicesNameProxyPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/namespaces/:namespace/services/:name/proxy/:path',
    deleteApiV1NamespacesNamespaceServicesNameProxyPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/api/v1/namespaces/:namespace/services/:name/proxy/:path',
    optionsApiV1NamespacesNamespaceServicesNameProxyPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/api/v1/namespaces/:namespace/services/:name/proxy/:path',
    headApiV1NamespacesNamespaceServicesNameProxyPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/namespaces/:namespace/services/:name/proxy/:path',
    patchApiV1NamespacesNamespaceServicesNameProxyPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:namespace/services/:name/status',
    getApiV1NamespacesNamespaceServicesNameStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/namespaces/:namespace/services/:name/status',
    putApiV1NamespacesNamespaceServicesNameStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/namespaces/:namespace/services/:name/status',
    patchApiV1NamespacesNamespaceServicesNameStatusHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:name',
    getApiV1NamespacesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/namespaces/:name',
    putApiV1NamespacesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/namespaces/:name',
    deleteApiV1NamespacesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/namespaces/:name',
    patchApiV1NamespacesNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/namespaces/:name/finalize',
    putApiV1NamespacesNameFinalizeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/namespaces/:name/status',
    getApiV1NamespacesNameStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/namespaces/:name/status',
    putApiV1NamespacesNameStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/namespaces/:name/status',
    patchApiV1NamespacesNameStatusHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/nodes',
    getApiV1NodesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/nodes',
    postApiV1NodesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/nodes',
    deleteApiV1NodesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/nodes/:name',
    getApiV1NodesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/nodes/:name',
    putApiV1NodesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/nodes/:name',
    deleteApiV1NodesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/nodes/:name',
    patchApiV1NodesNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/nodes/:name/proxy',
    getApiV1NodesNameProxyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/nodes/:name/proxy',
    putApiV1NodesNameProxyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/nodes/:name/proxy',
    postApiV1NodesNameProxyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/nodes/:name/proxy',
    deleteApiV1NodesNameProxyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/api/v1/nodes/:name/proxy',
    optionsApiV1NodesNameProxyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/api/v1/nodes/:name/proxy',
    headApiV1NodesNameProxyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/nodes/:name/proxy',
    patchApiV1NodesNameProxyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/nodes/:name/proxy/:path',
    getApiV1NodesNameProxyPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/nodes/:name/proxy/:path',
    putApiV1NodesNameProxyPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/nodes/:name/proxy/:path',
    postApiV1NodesNameProxyPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/nodes/:name/proxy/:path',
    deleteApiV1NodesNameProxyPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .options(
    '/api/v1/nodes/:name/proxy/:path',
    optionsApiV1NodesNameProxyPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/api/v1/nodes/:name/proxy/:path',
    headApiV1NodesNameProxyPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/nodes/:name/proxy/:path',
    patchApiV1NodesNameProxyPathHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/nodes/:name/status',
    getApiV1NodesNameStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/nodes/:name/status',
    putApiV1NodesNameStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/nodes/:name/status',
    patchApiV1NodesNameStatusHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/persistentvolumeclaims',
    getApiV1PersistentvolumeclaimsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/persistentvolumes',
    getApiV1PersistentvolumesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/persistentvolumes',
    postApiV1PersistentvolumesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/persistentvolumes',
    deleteApiV1PersistentvolumesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/persistentvolumes/:name',
    getApiV1PersistentvolumesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/persistentvolumes/:name',
    putApiV1PersistentvolumesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/persistentvolumes/:name',
    deleteApiV1PersistentvolumesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/persistentvolumes/:name',
    patchApiV1PersistentvolumesNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/persistentvolumes/:name/status',
    getApiV1PersistentvolumesNameStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/persistentvolumes/:name/status',
    putApiV1PersistentvolumesNameStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/v1/persistentvolumes/:name/status',
    patchApiV1PersistentvolumesNameStatusHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/pods',
    getApiV1PodsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/podtemplates',
    getApiV1PodtemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/replicationcontrollers',
    getApiV1ReplicationcontrollersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/resourcequotas',
    getApiV1ResourcequotasHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/secrets',
    getApiV1SecretsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/serviceaccounts',
    getApiV1ServiceaccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/services',
    getApiV1ServicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/configmaps',
    getApiV1WatchConfigmapsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/endpoints',
    getApiV1WatchEndpointsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/events',
    getApiV1WatchEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/limitranges',
    getApiV1WatchLimitrangesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/namespaces',
    getApiV1WatchNamespacesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/namespaces/:namespace/configmaps',
    getApiV1WatchNamespacesNamespaceConfigmapsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/namespaces/:namespace/configmaps/:name',
    getApiV1WatchNamespacesNamespaceConfigmapsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/namespaces/:namespace/endpoints',
    getApiV1WatchNamespacesNamespaceEndpointsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/namespaces/:namespace/endpoints/:name',
    getApiV1WatchNamespacesNamespaceEndpointsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/namespaces/:namespace/events',
    getApiV1WatchNamespacesNamespaceEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/namespaces/:namespace/events/:name',
    getApiV1WatchNamespacesNamespaceEventsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/namespaces/:namespace/limitranges',
    getApiV1WatchNamespacesNamespaceLimitrangesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/namespaces/:namespace/limitranges/:name',
    getApiV1WatchNamespacesNamespaceLimitrangesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/namespaces/:namespace/persistentvolumeclaims',
    getApiV1WatchNamespacesNamespacePersistentvolumeclaimsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/watch/namespaces/:namespace/persistentvolumeclaims/:name',
    getApiV1WatchNamespacesNamespacePersistentvolumeclaimsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/watch/namespaces/:namespace/pods',
    getApiV1WatchNamespacesNamespacePodsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/namespaces/:namespace/pods/:name',
    getApiV1WatchNamespacesNamespacePodsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/namespaces/:namespace/podtemplates',
    getApiV1WatchNamespacesNamespacePodtemplatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/namespaces/:namespace/podtemplates/:name',
    getApiV1WatchNamespacesNamespacePodtemplatesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/namespaces/:namespace/replicationcontrollers',
    getApiV1WatchNamespacesNamespaceReplicationcontrollersHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/watch/namespaces/:namespace/replicationcontrollers/:name',
    getApiV1WatchNamespacesNamespaceReplicationcontrollersNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/watch/namespaces/:namespace/resourcequotas',
    getApiV1WatchNamespacesNamespaceResourcequotasHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/namespaces/:namespace/resourcequotas/:name',
    getApiV1WatchNamespacesNamespaceResourcequotasNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/namespaces/:namespace/secrets',
    getApiV1WatchNamespacesNamespaceSecretsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/namespaces/:namespace/secrets/:name',
    getApiV1WatchNamespacesNamespaceSecretsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/namespaces/:namespace/serviceaccounts',
    getApiV1WatchNamespacesNamespaceServiceaccountsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/namespaces/:namespace/serviceaccounts/:name',
    getApiV1WatchNamespacesNamespaceServiceaccountsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/namespaces/:namespace/services',
    getApiV1WatchNamespacesNamespaceServicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/namespaces/:namespace/services/:name',
    getApiV1WatchNamespacesNamespaceServicesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/namespaces/:name',
    getApiV1WatchNamespacesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/nodes',
    getApiV1WatchNodesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/nodes/:name',
    getApiV1WatchNodesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/persistentvolumeclaims',
    getApiV1WatchPersistentvolumeclaimsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/persistentvolumes',
    getApiV1WatchPersistentvolumesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/persistentvolumes/:name',
    getApiV1WatchPersistentvolumesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/pods',
    getApiV1WatchPodsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/podtemplates',
    getApiV1WatchPodtemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/replicationcontrollers',
    getApiV1WatchReplicationcontrollersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/resourcequotas',
    getApiV1WatchResourcequotasHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/secrets',
    getApiV1WatchSecretsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/serviceaccounts',
    getApiV1WatchServiceaccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/watch/services',
    getApiV1WatchServicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
