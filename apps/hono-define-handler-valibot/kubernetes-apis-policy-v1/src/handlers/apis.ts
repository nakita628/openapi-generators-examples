import { Hono } from 'hono'
import {
  getApisPolicyV1IndexHandler,
  getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsHandler,
  postApisPolicyV1NamespacesNamespacePoddisruptionbudgetsHandler,
  deleteApisPolicyV1NamespacesNamespacePoddisruptionbudgetsHandler,
  getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameHandler,
  putApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameHandler,
  deleteApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameHandler,
  patchApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameHandler,
  getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatusHandler,
  putApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatusHandler,
  patchApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatusHandler,
  getApisPolicyV1PoddisruptionbudgetsHandler,
  getApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsHandler,
  getApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsNameHandler,
  getApisPolicyV1WatchPoddisruptionbudgetsHandler,
} from '../routes'

export const apisHandler = new Hono()
  .get(
    '/apis/policy/v1/',
    getApisPolicyV1IndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/policy/v1/namespaces/:namespace/poddisruptionbudgets',
    getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/apis/policy/v1/namespaces/:namespace/poddisruptionbudgets',
    postApisPolicyV1NamespacesNamespacePoddisruptionbudgetsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/policy/v1/namespaces/:namespace/poddisruptionbudgets',
    deleteApisPolicyV1NamespacesNamespacePoddisruptionbudgetsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/policy/v1/namespaces/:namespace/poddisruptionbudgets/:name',
    getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/policy/v1/namespaces/:namespace/poddisruptionbudgets/:name',
    putApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/policy/v1/namespaces/:namespace/poddisruptionbudgets/:name',
    deleteApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/policy/v1/namespaces/:namespace/poddisruptionbudgets/:name',
    patchApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/policy/v1/namespaces/:namespace/poddisruptionbudgets/:name/status',
    getApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatusHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/policy/v1/namespaces/:namespace/poddisruptionbudgets/:name/status',
    putApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatusHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/policy/v1/namespaces/:namespace/poddisruptionbudgets/:name/status',
    patchApisPolicyV1NamespacesNamespacePoddisruptionbudgetsNameStatusHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/policy/v1/poddisruptionbudgets',
    getApisPolicyV1PoddisruptionbudgetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/policy/v1/watch/namespaces/:namespace/poddisruptionbudgets',
    getApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/policy/v1/watch/namespaces/:namespace/poddisruptionbudgets/:name',
    getApisPolicyV1WatchNamespacesNamespacePoddisruptionbudgetsNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/policy/v1/watch/poddisruptionbudgets',
    getApisPolicyV1WatchPoddisruptionbudgetsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
