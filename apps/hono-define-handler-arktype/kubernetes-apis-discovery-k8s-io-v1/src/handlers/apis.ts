import { Hono } from 'hono'
import {
  getApisDiscoveryK8sIoV1IndexHandler,
  getApisDiscoveryK8sIoV1EndpointslicesHandler,
  getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesHandler,
  postApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesHandler,
  deleteApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesHandler,
  getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameHandler,
  putApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameHandler,
  deleteApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameHandler,
  patchApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameHandler,
  getApisDiscoveryK8sIoV1WatchEndpointslicesHandler,
  getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesHandler,
  getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesNameHandler,
} from '../routes'

export const apisHandler = new Hono()
  .get(
    '/apis/discovery.k8s.io/v1/',
    getApisDiscoveryK8sIoV1IndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/discovery.k8s.io/v1/endpointslices',
    getApisDiscoveryK8sIoV1EndpointslicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/discovery.k8s.io/v1/namespaces/:namespace/endpointslices',
    getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/apis/discovery.k8s.io/v1/namespaces/:namespace/endpointslices',
    postApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/discovery.k8s.io/v1/namespaces/:namespace/endpointslices',
    deleteApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/discovery.k8s.io/v1/namespaces/:namespace/endpointslices/:name',
    getApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/discovery.k8s.io/v1/namespaces/:namespace/endpointslices/:name',
    putApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/discovery.k8s.io/v1/namespaces/:namespace/endpointslices/:name',
    deleteApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/discovery.k8s.io/v1/namespaces/:namespace/endpointslices/:name',
    patchApisDiscoveryK8sIoV1NamespacesNamespaceEndpointslicesNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/discovery.k8s.io/v1/watch/endpointslices',
    getApisDiscoveryK8sIoV1WatchEndpointslicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/discovery.k8s.io/v1/watch/namespaces/:namespace/endpointslices',
    getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/discovery.k8s.io/v1/watch/namespaces/:namespace/endpointslices/:name',
    getApisDiscoveryK8sIoV1WatchNamespacesNamespaceEndpointslicesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
