import { Hono } from 'hono'
import {
  getApisApiextensionsK8sIoV1IndexHandler,
  getApisApiextensionsK8sIoV1CustomresourcedefinitionsHandler,
  postApisApiextensionsK8sIoV1CustomresourcedefinitionsHandler,
  deleteApisApiextensionsK8sIoV1CustomresourcedefinitionsHandler,
  getApisApiextensionsK8sIoV1CustomresourcedefinitionsNameHandler,
  putApisApiextensionsK8sIoV1CustomresourcedefinitionsNameHandler,
  deleteApisApiextensionsK8sIoV1CustomresourcedefinitionsNameHandler,
  patchApisApiextensionsK8sIoV1CustomresourcedefinitionsNameHandler,
  getApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatusHandler,
  putApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatusHandler,
  patchApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatusHandler,
  getApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsHandler,
  getApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsNameHandler,
} from '../routes'

export const apisHandler = new Hono()
  .get(
    '/apis/apiextensions.k8s.io/v1/',
    getApisApiextensionsK8sIoV1IndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions',
    getApisApiextensionsK8sIoV1CustomresourcedefinitionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions',
    postApisApiextensionsK8sIoV1CustomresourcedefinitionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions',
    deleteApisApiextensionsK8sIoV1CustomresourcedefinitionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/:name',
    getApisApiextensionsK8sIoV1CustomresourcedefinitionsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/:name',
    putApisApiextensionsK8sIoV1CustomresourcedefinitionsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/:name',
    deleteApisApiextensionsK8sIoV1CustomresourcedefinitionsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/:name',
    patchApisApiextensionsK8sIoV1CustomresourcedefinitionsNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/:name/status',
    getApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatusHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/:name/status',
    putApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatusHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/apiextensions.k8s.io/v1/customresourcedefinitions/:name/status',
    patchApisApiextensionsK8sIoV1CustomresourcedefinitionsNameStatusHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/apiextensions.k8s.io/v1/watch/customresourcedefinitions',
    getApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/apiextensions.k8s.io/v1/watch/customresourcedefinitions/:name',
    getApisApiextensionsK8sIoV1WatchCustomresourcedefinitionsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
