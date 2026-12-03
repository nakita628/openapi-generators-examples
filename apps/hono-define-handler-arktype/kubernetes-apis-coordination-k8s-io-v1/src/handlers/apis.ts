import { Hono } from 'hono'
import {
  getApisCoordinationK8sIoV1IndexHandler,
  getApisCoordinationK8sIoV1LeasesHandler,
  getApisCoordinationK8sIoV1NamespacesNamespaceLeasesHandler,
  postApisCoordinationK8sIoV1NamespacesNamespaceLeasesHandler,
  deleteApisCoordinationK8sIoV1NamespacesNamespaceLeasesHandler,
  getApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameHandler,
  putApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameHandler,
  deleteApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameHandler,
  patchApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameHandler,
  getApisCoordinationK8sIoV1WatchLeasesHandler,
  getApisCoordinationK8sIoV1WatchNamespacesNamespaceLeasesHandler,
  getApisCoordinationK8sIoV1WatchNamespacesNamespaceLeasesNameHandler,
} from '../routes'

export const apisHandler = new Hono()
  .get(
    '/apis/coordination.k8s.io/v1/',
    getApisCoordinationK8sIoV1IndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/coordination.k8s.io/v1/leases',
    getApisCoordinationK8sIoV1LeasesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/coordination.k8s.io/v1/namespaces/:namespace/leases',
    getApisCoordinationK8sIoV1NamespacesNamespaceLeasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/coordination.k8s.io/v1/namespaces/:namespace/leases',
    postApisCoordinationK8sIoV1NamespacesNamespaceLeasesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/coordination.k8s.io/v1/namespaces/:namespace/leases',
    deleteApisCoordinationK8sIoV1NamespacesNamespaceLeasesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/coordination.k8s.io/v1/namespaces/:namespace/leases/:name',
    getApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/coordination.k8s.io/v1/namespaces/:namespace/leases/:name',
    putApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/coordination.k8s.io/v1/namespaces/:namespace/leases/:name',
    deleteApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/coordination.k8s.io/v1/namespaces/:namespace/leases/:name',
    patchApisCoordinationK8sIoV1NamespacesNamespaceLeasesNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/coordination.k8s.io/v1/watch/leases',
    getApisCoordinationK8sIoV1WatchLeasesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/coordination.k8s.io/v1/watch/namespaces/:namespace/leases',
    getApisCoordinationK8sIoV1WatchNamespacesNamespaceLeasesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/coordination.k8s.io/v1/watch/namespaces/:namespace/leases/:name',
    getApisCoordinationK8sIoV1WatchNamespacesNamespaceLeasesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
