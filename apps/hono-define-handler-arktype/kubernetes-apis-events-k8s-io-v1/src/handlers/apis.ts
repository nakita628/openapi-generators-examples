import { Hono } from 'hono'
import {
  getApisEventsK8sIoV1IndexHandler,
  getApisEventsK8sIoV1EventsHandler,
  getApisEventsK8sIoV1NamespacesNamespaceEventsHandler,
  postApisEventsK8sIoV1NamespacesNamespaceEventsHandler,
  deleteApisEventsK8sIoV1NamespacesNamespaceEventsHandler,
  getApisEventsK8sIoV1NamespacesNamespaceEventsNameHandler,
  putApisEventsK8sIoV1NamespacesNamespaceEventsNameHandler,
  deleteApisEventsK8sIoV1NamespacesNamespaceEventsNameHandler,
  patchApisEventsK8sIoV1NamespacesNamespaceEventsNameHandler,
  getApisEventsK8sIoV1WatchEventsHandler,
  getApisEventsK8sIoV1WatchNamespacesNamespaceEventsHandler,
  getApisEventsK8sIoV1WatchNamespacesNamespaceEventsNameHandler,
} from '../routes'

export const apisHandler = new Hono()
  .get(
    '/apis/events.k8s.io/v1/',
    getApisEventsK8sIoV1IndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/events.k8s.io/v1/events',
    getApisEventsK8sIoV1EventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/events.k8s.io/v1/namespaces/:namespace/events',
    getApisEventsK8sIoV1NamespacesNamespaceEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/events.k8s.io/v1/namespaces/:namespace/events',
    postApisEventsK8sIoV1NamespacesNamespaceEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/events.k8s.io/v1/namespaces/:namespace/events',
    deleteApisEventsK8sIoV1NamespacesNamespaceEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/events.k8s.io/v1/namespaces/:namespace/events/:name',
    getApisEventsK8sIoV1NamespacesNamespaceEventsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/events.k8s.io/v1/namespaces/:namespace/events/:name',
    putApisEventsK8sIoV1NamespacesNamespaceEventsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/events.k8s.io/v1/namespaces/:namespace/events/:name',
    deleteApisEventsK8sIoV1NamespacesNamespaceEventsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/events.k8s.io/v1/namespaces/:namespace/events/:name',
    patchApisEventsK8sIoV1NamespacesNamespaceEventsNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/events.k8s.io/v1/watch/events',
    getApisEventsK8sIoV1WatchEventsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/events.k8s.io/v1/watch/namespaces/:namespace/events',
    getApisEventsK8sIoV1WatchNamespacesNamespaceEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/events.k8s.io/v1/watch/namespaces/:namespace/events/:name',
    getApisEventsK8sIoV1WatchNamespacesNamespaceEventsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
