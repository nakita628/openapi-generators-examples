import { Hono } from 'hono'
import {
  getApisApiregistrationK8sIoV1IndexHandler,
  getApisApiregistrationK8sIoV1ApiservicesHandler,
  postApisApiregistrationK8sIoV1ApiservicesHandler,
  deleteApisApiregistrationK8sIoV1ApiservicesHandler,
  getApisApiregistrationK8sIoV1ApiservicesNameHandler,
  putApisApiregistrationK8sIoV1ApiservicesNameHandler,
  deleteApisApiregistrationK8sIoV1ApiservicesNameHandler,
  patchApisApiregistrationK8sIoV1ApiservicesNameHandler,
  getApisApiregistrationK8sIoV1ApiservicesNameStatusHandler,
  putApisApiregistrationK8sIoV1ApiservicesNameStatusHandler,
  patchApisApiregistrationK8sIoV1ApiservicesNameStatusHandler,
  getApisApiregistrationK8sIoV1WatchApiservicesHandler,
  getApisApiregistrationK8sIoV1WatchApiservicesNameHandler,
} from '../routes'

export const apisHandler = new Hono()
  .get(
    '/apis/apiregistration.k8s.io/v1/',
    getApisApiregistrationK8sIoV1IndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/apiregistration.k8s.io/v1/apiservices',
    getApisApiregistrationK8sIoV1ApiservicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/apiregistration.k8s.io/v1/apiservices',
    postApisApiregistrationK8sIoV1ApiservicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/apiregistration.k8s.io/v1/apiservices',
    deleteApisApiregistrationK8sIoV1ApiservicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/apiregistration.k8s.io/v1/apiservices/:name',
    getApisApiregistrationK8sIoV1ApiservicesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/apiregistration.k8s.io/v1/apiservices/:name',
    putApisApiregistrationK8sIoV1ApiservicesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/apiregistration.k8s.io/v1/apiservices/:name',
    deleteApisApiregistrationK8sIoV1ApiservicesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/apiregistration.k8s.io/v1/apiservices/:name',
    patchApisApiregistrationK8sIoV1ApiservicesNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/apiregistration.k8s.io/v1/apiservices/:name/status',
    getApisApiregistrationK8sIoV1ApiservicesNameStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/apiregistration.k8s.io/v1/apiservices/:name/status',
    putApisApiregistrationK8sIoV1ApiservicesNameStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/apiregistration.k8s.io/v1/apiservices/:name/status',
    patchApisApiregistrationK8sIoV1ApiservicesNameStatusHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/apiregistration.k8s.io/v1/watch/apiservices',
    getApisApiregistrationK8sIoV1WatchApiservicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/apiregistration.k8s.io/v1/watch/apiservices/:name',
    getApisApiregistrationK8sIoV1WatchApiservicesNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
