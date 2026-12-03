import { Hono } from 'hono'
import {
  getApisNodeK8sIoV1IndexHandler,
  getApisNodeK8sIoV1RuntimeclassesHandler,
  postApisNodeK8sIoV1RuntimeclassesHandler,
  deleteApisNodeK8sIoV1RuntimeclassesHandler,
  getApisNodeK8sIoV1RuntimeclassesNameHandler,
  putApisNodeK8sIoV1RuntimeclassesNameHandler,
  deleteApisNodeK8sIoV1RuntimeclassesNameHandler,
  patchApisNodeK8sIoV1RuntimeclassesNameHandler,
  getApisNodeK8sIoV1WatchRuntimeclassesHandler,
  getApisNodeK8sIoV1WatchRuntimeclassesNameHandler,
} from '../routes'

export const apisHandler = new Hono()
  .get(
    '/apis/node.k8s.io/v1/',
    getApisNodeK8sIoV1IndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/node.k8s.io/v1/runtimeclasses',
    getApisNodeK8sIoV1RuntimeclassesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/node.k8s.io/v1/runtimeclasses',
    postApisNodeK8sIoV1RuntimeclassesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/node.k8s.io/v1/runtimeclasses',
    deleteApisNodeK8sIoV1RuntimeclassesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/node.k8s.io/v1/runtimeclasses/:name',
    getApisNodeK8sIoV1RuntimeclassesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/node.k8s.io/v1/runtimeclasses/:name',
    putApisNodeK8sIoV1RuntimeclassesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/node.k8s.io/v1/runtimeclasses/:name',
    deleteApisNodeK8sIoV1RuntimeclassesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/node.k8s.io/v1/runtimeclasses/:name',
    patchApisNodeK8sIoV1RuntimeclassesNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/node.k8s.io/v1/watch/runtimeclasses',
    getApisNodeK8sIoV1WatchRuntimeclassesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/node.k8s.io/v1/watch/runtimeclasses/:name',
    getApisNodeK8sIoV1WatchRuntimeclassesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
