import { Hono } from 'hono'
import {
  getApisSchedulingK8sIoV1IndexHandler,
  getApisSchedulingK8sIoV1PriorityclassesHandler,
  postApisSchedulingK8sIoV1PriorityclassesHandler,
  deleteApisSchedulingK8sIoV1PriorityclassesHandler,
  getApisSchedulingK8sIoV1PriorityclassesNameHandler,
  putApisSchedulingK8sIoV1PriorityclassesNameHandler,
  deleteApisSchedulingK8sIoV1PriorityclassesNameHandler,
  patchApisSchedulingK8sIoV1PriorityclassesNameHandler,
  getApisSchedulingK8sIoV1WatchPriorityclassesHandler,
  getApisSchedulingK8sIoV1WatchPriorityclassesNameHandler,
} from '../routes'

export const apisHandler = new Hono()
  .get(
    '/apis/scheduling.k8s.io/v1/',
    getApisSchedulingK8sIoV1IndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/scheduling.k8s.io/v1/priorityclasses',
    getApisSchedulingK8sIoV1PriorityclassesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/scheduling.k8s.io/v1/priorityclasses',
    postApisSchedulingK8sIoV1PriorityclassesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/scheduling.k8s.io/v1/priorityclasses',
    deleteApisSchedulingK8sIoV1PriorityclassesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/scheduling.k8s.io/v1/priorityclasses/:name',
    getApisSchedulingK8sIoV1PriorityclassesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/scheduling.k8s.io/v1/priorityclasses/:name',
    putApisSchedulingK8sIoV1PriorityclassesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/scheduling.k8s.io/v1/priorityclasses/:name',
    deleteApisSchedulingK8sIoV1PriorityclassesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/scheduling.k8s.io/v1/priorityclasses/:name',
    patchApisSchedulingK8sIoV1PriorityclassesNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/scheduling.k8s.io/v1/watch/priorityclasses',
    getApisSchedulingK8sIoV1WatchPriorityclassesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/scheduling.k8s.io/v1/watch/priorityclasses/:name',
    getApisSchedulingK8sIoV1WatchPriorityclassesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
