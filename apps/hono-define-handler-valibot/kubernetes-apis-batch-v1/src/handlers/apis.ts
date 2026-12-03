import { Hono } from 'hono'
import {
  getApisBatchV1IndexHandler,
  getApisBatchV1CronjobsHandler,
  getApisBatchV1JobsHandler,
  getApisBatchV1NamespacesNamespaceCronjobsHandler,
  postApisBatchV1NamespacesNamespaceCronjobsHandler,
  deleteApisBatchV1NamespacesNamespaceCronjobsHandler,
  getApisBatchV1NamespacesNamespaceCronjobsNameHandler,
  putApisBatchV1NamespacesNamespaceCronjobsNameHandler,
  deleteApisBatchV1NamespacesNamespaceCronjobsNameHandler,
  patchApisBatchV1NamespacesNamespaceCronjobsNameHandler,
  getApisBatchV1NamespacesNamespaceCronjobsNameStatusHandler,
  putApisBatchV1NamespacesNamespaceCronjobsNameStatusHandler,
  patchApisBatchV1NamespacesNamespaceCronjobsNameStatusHandler,
  getApisBatchV1NamespacesNamespaceJobsHandler,
  postApisBatchV1NamespacesNamespaceJobsHandler,
  deleteApisBatchV1NamespacesNamespaceJobsHandler,
  getApisBatchV1NamespacesNamespaceJobsNameHandler,
  putApisBatchV1NamespacesNamespaceJobsNameHandler,
  deleteApisBatchV1NamespacesNamespaceJobsNameHandler,
  patchApisBatchV1NamespacesNamespaceJobsNameHandler,
  getApisBatchV1NamespacesNamespaceJobsNameStatusHandler,
  putApisBatchV1NamespacesNamespaceJobsNameStatusHandler,
  patchApisBatchV1NamespacesNamespaceJobsNameStatusHandler,
  getApisBatchV1WatchCronjobsHandler,
  getApisBatchV1WatchJobsHandler,
  getApisBatchV1WatchNamespacesNamespaceCronjobsHandler,
  getApisBatchV1WatchNamespacesNamespaceCronjobsNameHandler,
  getApisBatchV1WatchNamespacesNamespaceJobsHandler,
  getApisBatchV1WatchNamespacesNamespaceJobsNameHandler,
} from '../routes'

export const apisHandler = new Hono()
  .get(
    '/apis/batch/v1/',
    getApisBatchV1IndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/batch/v1/cronjobs',
    getApisBatchV1CronjobsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/batch/v1/jobs',
    getApisBatchV1JobsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/batch/v1/namespaces/:namespace/cronjobs',
    getApisBatchV1NamespacesNamespaceCronjobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/batch/v1/namespaces/:namespace/cronjobs',
    postApisBatchV1NamespacesNamespaceCronjobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/batch/v1/namespaces/:namespace/cronjobs',
    deleteApisBatchV1NamespacesNamespaceCronjobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/batch/v1/namespaces/:namespace/cronjobs/:name',
    getApisBatchV1NamespacesNamespaceCronjobsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/batch/v1/namespaces/:namespace/cronjobs/:name',
    putApisBatchV1NamespacesNamespaceCronjobsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/batch/v1/namespaces/:namespace/cronjobs/:name',
    deleteApisBatchV1NamespacesNamespaceCronjobsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/batch/v1/namespaces/:namespace/cronjobs/:name',
    patchApisBatchV1NamespacesNamespaceCronjobsNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/batch/v1/namespaces/:namespace/cronjobs/:name/status',
    getApisBatchV1NamespacesNamespaceCronjobsNameStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/batch/v1/namespaces/:namespace/cronjobs/:name/status',
    putApisBatchV1NamespacesNamespaceCronjobsNameStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/batch/v1/namespaces/:namespace/cronjobs/:name/status',
    patchApisBatchV1NamespacesNamespaceCronjobsNameStatusHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/batch/v1/namespaces/:namespace/jobs',
    getApisBatchV1NamespacesNamespaceJobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apis/batch/v1/namespaces/:namespace/jobs',
    postApisBatchV1NamespacesNamespaceJobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/batch/v1/namespaces/:namespace/jobs',
    deleteApisBatchV1NamespacesNamespaceJobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/batch/v1/namespaces/:namespace/jobs/:name',
    getApisBatchV1NamespacesNamespaceJobsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/batch/v1/namespaces/:namespace/jobs/:name',
    putApisBatchV1NamespacesNamespaceJobsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/apis/batch/v1/namespaces/:namespace/jobs/:name',
    deleteApisBatchV1NamespacesNamespaceJobsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/batch/v1/namespaces/:namespace/jobs/:name',
    patchApisBatchV1NamespacesNamespaceJobsNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/batch/v1/namespaces/:namespace/jobs/:name/status',
    getApisBatchV1NamespacesNamespaceJobsNameStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/apis/batch/v1/namespaces/:namespace/jobs/:name/status',
    putApisBatchV1NamespacesNamespaceJobsNameStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/apis/batch/v1/namespaces/:namespace/jobs/:name/status',
    patchApisBatchV1NamespacesNamespaceJobsNameStatusHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/batch/v1/watch/cronjobs',
    getApisBatchV1WatchCronjobsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/batch/v1/watch/jobs',
    getApisBatchV1WatchJobsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/batch/v1/watch/namespaces/:namespace/cronjobs',
    getApisBatchV1WatchNamespacesNamespaceCronjobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/batch/v1/watch/namespaces/:namespace/cronjobs/:name',
    getApisBatchV1WatchNamespacesNamespaceCronjobsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/batch/v1/watch/namespaces/:namespace/jobs',
    getApisBatchV1WatchNamespacesNamespaceJobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/batch/v1/watch/namespaces/:namespace/jobs/:name',
    getApisBatchV1WatchNamespacesNamespaceJobsNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
