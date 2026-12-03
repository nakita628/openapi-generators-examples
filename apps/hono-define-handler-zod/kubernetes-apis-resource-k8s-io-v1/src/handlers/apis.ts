import { Hono } from 'hono'
import {
  getApisResourceK8sIoV1IndexHandler,
  getApisResourceK8sIoV1DeviceclassesHandler,
  postApisResourceK8sIoV1DeviceclassesHandler,
  deleteApisResourceK8sIoV1DeviceclassesHandler,
  getApisResourceK8sIoV1DeviceclassesNameHandler,
  putApisResourceK8sIoV1DeviceclassesNameHandler,
  deleteApisResourceK8sIoV1DeviceclassesNameHandler,
  patchApisResourceK8sIoV1DeviceclassesNameHandler,
  getApisResourceK8sIoV1DevicetaintrulesHandler,
  postApisResourceK8sIoV1DevicetaintrulesHandler,
  deleteApisResourceK8sIoV1DevicetaintrulesHandler,
  getApisResourceK8sIoV1DevicetaintrulesNameHandler,
  putApisResourceK8sIoV1DevicetaintrulesNameHandler,
  deleteApisResourceK8sIoV1DevicetaintrulesNameHandler,
  patchApisResourceK8sIoV1DevicetaintrulesNameHandler,
  getApisResourceK8sIoV1DevicetaintrulesNameStatusHandler,
  putApisResourceK8sIoV1DevicetaintrulesNameStatusHandler,
  patchApisResourceK8sIoV1DevicetaintrulesNameStatusHandler,
  getApisResourceK8sIoV1NamespacesNamespaceResourceclaimsHandler,
  postApisResourceK8sIoV1NamespacesNamespaceResourceclaimsHandler,
  deleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimsHandler,
  getApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameHandler,
  putApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameHandler,
  deleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameHandler,
  patchApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameHandler,
  getApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatusHandler,
  putApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatusHandler,
  patchApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatusHandler,
  getApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesHandler,
  postApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesHandler,
  deleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesHandler,
  getApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameHandler,
  putApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameHandler,
  deleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameHandler,
  patchApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameHandler,
  getApisResourceK8sIoV1ResourceclaimsHandler,
  getApisResourceK8sIoV1ResourceclaimtemplatesHandler,
  getApisResourceK8sIoV1ResourceslicesHandler,
  postApisResourceK8sIoV1ResourceslicesHandler,
  deleteApisResourceK8sIoV1ResourceslicesHandler,
  getApisResourceK8sIoV1ResourceslicesNameHandler,
  putApisResourceK8sIoV1ResourceslicesNameHandler,
  deleteApisResourceK8sIoV1ResourceslicesNameHandler,
  patchApisResourceK8sIoV1ResourceslicesNameHandler,
  getApisResourceK8sIoV1WatchDeviceclassesHandler,
  getApisResourceK8sIoV1WatchDeviceclassesNameHandler,
  getApisResourceK8sIoV1WatchDevicetaintrulesHandler,
  getApisResourceK8sIoV1WatchDevicetaintrulesNameHandler,
  getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimsHandler,
  getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimsNameHandler,
  getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimtemplatesHandler,
  getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimtemplatesNameHandler,
  getApisResourceK8sIoV1WatchResourceclaimsHandler,
  getApisResourceK8sIoV1WatchResourceclaimtemplatesHandler,
  getApisResourceK8sIoV1WatchResourceslicesHandler,
  getApisResourceK8sIoV1WatchResourceslicesNameHandler,
} from '../routes'

export const apisHandler = new Hono()
  .get(
    '/apis/resource.k8s.io/v1/',
    getApisResourceK8sIoV1IndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/resource.k8s.io/v1/deviceclasses',
    getApisResourceK8sIoV1DeviceclassesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/resource.k8s.io/v1/deviceclasses',
    postApisResourceK8sIoV1DeviceclassesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/resource.k8s.io/v1/deviceclasses',
    deleteApisResourceK8sIoV1DeviceclassesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/resource.k8s.io/v1/deviceclasses/:name',
    getApisResourceK8sIoV1DeviceclassesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/resource.k8s.io/v1/deviceclasses/:name',
    putApisResourceK8sIoV1DeviceclassesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/resource.k8s.io/v1/deviceclasses/:name',
    deleteApisResourceK8sIoV1DeviceclassesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/resource.k8s.io/v1/deviceclasses/:name',
    patchApisResourceK8sIoV1DeviceclassesNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/resource.k8s.io/v1/devicetaintrules',
    getApisResourceK8sIoV1DevicetaintrulesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/resource.k8s.io/v1/devicetaintrules',
    postApisResourceK8sIoV1DevicetaintrulesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/resource.k8s.io/v1/devicetaintrules',
    deleteApisResourceK8sIoV1DevicetaintrulesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/resource.k8s.io/v1/devicetaintrules/:name',
    getApisResourceK8sIoV1DevicetaintrulesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/resource.k8s.io/v1/devicetaintrules/:name',
    putApisResourceK8sIoV1DevicetaintrulesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/resource.k8s.io/v1/devicetaintrules/:name',
    deleteApisResourceK8sIoV1DevicetaintrulesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/resource.k8s.io/v1/devicetaintrules/:name',
    patchApisResourceK8sIoV1DevicetaintrulesNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/resource.k8s.io/v1/devicetaintrules/:name/status',
    getApisResourceK8sIoV1DevicetaintrulesNameStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/resource.k8s.io/v1/devicetaintrules/:name/status',
    putApisResourceK8sIoV1DevicetaintrulesNameStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/resource.k8s.io/v1/devicetaintrules/:name/status',
    patchApisResourceK8sIoV1DevicetaintrulesNameStatusHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaims',
    getApisResourceK8sIoV1NamespacesNamespaceResourceclaimsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaims',
    postApisResourceK8sIoV1NamespacesNamespaceResourceclaimsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaims',
    deleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaims/:name',
    getApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaims/:name',
    putApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaims/:name',
    deleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaims/:name',
    patchApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaims/:name/status',
    getApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatusHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaims/:name/status',
    putApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatusHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaims/:name/status',
    patchApisResourceK8sIoV1NamespacesNamespaceResourceclaimsNameStatusHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaimtemplates',
    getApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaimtemplates',
    postApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaimtemplates',
    deleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaimtemplates/:name',
    getApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaimtemplates/:name',
    putApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaimtemplates/:name',
    deleteApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaimtemplates/:name',
    patchApisResourceK8sIoV1NamespacesNamespaceResourceclaimtemplatesNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/resource.k8s.io/v1/resourceclaims',
    getApisResourceK8sIoV1ResourceclaimsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/resource.k8s.io/v1/resourceclaimtemplates',
    getApisResourceK8sIoV1ResourceclaimtemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/resource.k8s.io/v1/resourceslices',
    getApisResourceK8sIoV1ResourceslicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/resource.k8s.io/v1/resourceslices',
    postApisResourceK8sIoV1ResourceslicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/resource.k8s.io/v1/resourceslices',
    deleteApisResourceK8sIoV1ResourceslicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/resource.k8s.io/v1/resourceslices/:name',
    getApisResourceK8sIoV1ResourceslicesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/resource.k8s.io/v1/resourceslices/:name',
    putApisResourceK8sIoV1ResourceslicesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/resource.k8s.io/v1/resourceslices/:name',
    deleteApisResourceK8sIoV1ResourceslicesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/resource.k8s.io/v1/resourceslices/:name',
    patchApisResourceK8sIoV1ResourceslicesNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/resource.k8s.io/v1/watch/deviceclasses',
    getApisResourceK8sIoV1WatchDeviceclassesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/resource.k8s.io/v1/watch/deviceclasses/:name',
    getApisResourceK8sIoV1WatchDeviceclassesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/resource.k8s.io/v1/watch/devicetaintrules',
    getApisResourceK8sIoV1WatchDevicetaintrulesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/resource.k8s.io/v1/watch/devicetaintrules/:name',
    getApisResourceK8sIoV1WatchDevicetaintrulesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/resource.k8s.io/v1/watch/namespaces/:namespace/resourceclaims',
    getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/resource.k8s.io/v1/watch/namespaces/:namespace/resourceclaims/:name',
    getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/resource.k8s.io/v1/watch/namespaces/:namespace/resourceclaimtemplates',
    getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimtemplatesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/resource.k8s.io/v1/watch/namespaces/:namespace/resourceclaimtemplates/:name',
    getApisResourceK8sIoV1WatchNamespacesNamespaceResourceclaimtemplatesNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/resource.k8s.io/v1/watch/resourceclaims',
    getApisResourceK8sIoV1WatchResourceclaimsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/resource.k8s.io/v1/watch/resourceclaimtemplates',
    getApisResourceK8sIoV1WatchResourceclaimtemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/resource.k8s.io/v1/watch/resourceslices',
    getApisResourceK8sIoV1WatchResourceslicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/resource.k8s.io/v1/watch/resourceslices/:name',
    getApisResourceK8sIoV1WatchResourceslicesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
