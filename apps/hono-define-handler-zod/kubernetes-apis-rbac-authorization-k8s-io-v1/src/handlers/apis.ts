import { Hono } from 'hono'
import {
  getApisRbacAuthorizationK8sIoV1IndexHandler,
  getApisRbacAuthorizationK8sIoV1ClusterrolebindingsHandler,
  postApisRbacAuthorizationK8sIoV1ClusterrolebindingsHandler,
  deleteApisRbacAuthorizationK8sIoV1ClusterrolebindingsHandler,
  getApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameHandler,
  putApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameHandler,
  deleteApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameHandler,
  patchApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameHandler,
  getApisRbacAuthorizationK8sIoV1ClusterrolesHandler,
  postApisRbacAuthorizationK8sIoV1ClusterrolesHandler,
  deleteApisRbacAuthorizationK8sIoV1ClusterrolesHandler,
  getApisRbacAuthorizationK8sIoV1ClusterrolesNameHandler,
  putApisRbacAuthorizationK8sIoV1ClusterrolesNameHandler,
  deleteApisRbacAuthorizationK8sIoV1ClusterrolesNameHandler,
  patchApisRbacAuthorizationK8sIoV1ClusterrolesNameHandler,
  getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsHandler,
  postApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsHandler,
  deleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsHandler,
  getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameHandler,
  putApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameHandler,
  deleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameHandler,
  patchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameHandler,
  getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesHandler,
  postApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesHandler,
  deleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesHandler,
  getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameHandler,
  putApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameHandler,
  deleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameHandler,
  patchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameHandler,
  getApisRbacAuthorizationK8sIoV1RolebindingsHandler,
  getApisRbacAuthorizationK8sIoV1RolesHandler,
  getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsHandler,
  getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsNameHandler,
  getApisRbacAuthorizationK8sIoV1WatchClusterrolesHandler,
  getApisRbacAuthorizationK8sIoV1WatchClusterrolesNameHandler,
  getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsHandler,
  getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsNameHandler,
  getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesHandler,
  getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesNameHandler,
  getApisRbacAuthorizationK8sIoV1WatchRolebindingsHandler,
  getApisRbacAuthorizationK8sIoV1WatchRolesHandler,
} from '../routes'

export const apisHandler = new Hono()
  .get(
    '/apis/rbac.authorization.k8s.io/v1/',
    getApisRbacAuthorizationK8sIoV1IndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings',
    getApisRbacAuthorizationK8sIoV1ClusterrolebindingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings',
    postApisRbacAuthorizationK8sIoV1ClusterrolebindingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings',
    deleteApisRbacAuthorizationK8sIoV1ClusterrolebindingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings/:name',
    getApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings/:name',
    putApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings/:name',
    deleteApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings/:name',
    patchApisRbacAuthorizationK8sIoV1ClusterrolebindingsNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/rbac.authorization.k8s.io/v1/clusterroles',
    getApisRbacAuthorizationK8sIoV1ClusterrolesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/rbac.authorization.k8s.io/v1/clusterroles',
    postApisRbacAuthorizationK8sIoV1ClusterrolesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/rbac.authorization.k8s.io/v1/clusterroles',
    deleteApisRbacAuthorizationK8sIoV1ClusterrolesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/rbac.authorization.k8s.io/v1/clusterroles/:name',
    getApisRbacAuthorizationK8sIoV1ClusterrolesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/rbac.authorization.k8s.io/v1/clusterroles/:name',
    putApisRbacAuthorizationK8sIoV1ClusterrolesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/rbac.authorization.k8s.io/v1/clusterroles/:name',
    deleteApisRbacAuthorizationK8sIoV1ClusterrolesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/rbac.authorization.k8s.io/v1/clusterroles/:name',
    patchApisRbacAuthorizationK8sIoV1ClusterrolesNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/rolebindings',
    getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/rolebindings',
    postApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/rolebindings',
    deleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/rolebindings/:name',
    getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/rolebindings/:name',
    putApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/rolebindings/:name',
    deleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/rolebindings/:name',
    patchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolebindingsNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/roles',
    getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/roles',
    postApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/roles',
    deleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/roles/:name',
    getApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/roles/:name',
    putApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/roles/:name',
    deleteApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/roles/:name',
    patchApisRbacAuthorizationK8sIoV1NamespacesNamespaceRolesNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/rbac.authorization.k8s.io/v1/rolebindings',
    getApisRbacAuthorizationK8sIoV1RolebindingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/rbac.authorization.k8s.io/v1/roles',
    getApisRbacAuthorizationK8sIoV1RolesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/rbac.authorization.k8s.io/v1/watch/clusterrolebindings',
    getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/rbac.authorization.k8s.io/v1/watch/clusterrolebindings/:name',
    getApisRbacAuthorizationK8sIoV1WatchClusterrolebindingsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/rbac.authorization.k8s.io/v1/watch/clusterroles',
    getApisRbacAuthorizationK8sIoV1WatchClusterrolesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/rbac.authorization.k8s.io/v1/watch/clusterroles/:name',
    getApisRbacAuthorizationK8sIoV1WatchClusterrolesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/rbac.authorization.k8s.io/v1/watch/namespaces/:namespace/rolebindings',
    getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/rbac.authorization.k8s.io/v1/watch/namespaces/:namespace/rolebindings/:name',
    getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolebindingsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/rbac.authorization.k8s.io/v1/watch/namespaces/:namespace/roles',
    getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/rbac.authorization.k8s.io/v1/watch/namespaces/:namespace/roles/:name',
    getApisRbacAuthorizationK8sIoV1WatchNamespacesNamespaceRolesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/rbac.authorization.k8s.io/v1/watch/rolebindings',
    getApisRbacAuthorizationK8sIoV1WatchRolebindingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/rbac.authorization.k8s.io/v1/watch/roles',
    getApisRbacAuthorizationK8sIoV1WatchRolesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
