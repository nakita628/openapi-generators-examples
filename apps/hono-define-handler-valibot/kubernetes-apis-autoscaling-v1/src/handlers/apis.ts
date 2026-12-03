import { Hono } from 'hono'
import {
  getApisAutoscalingV1IndexHandler,
  getApisAutoscalingV1HorizontalpodautoscalersHandler,
  getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersHandler,
  postApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersHandler,
  deleteApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersHandler,
  getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameHandler,
  putApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameHandler,
  deleteApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameHandler,
  patchApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameHandler,
  getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatusHandler,
  putApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatusHandler,
  patchApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatusHandler,
  getApisAutoscalingV1WatchHorizontalpodautoscalersHandler,
  getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersHandler,
  getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersNameHandler,
} from '../routes'

export const apisHandler = new Hono()
  .get(
    '/apis/autoscaling/v1/',
    getApisAutoscalingV1IndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/autoscaling/v1/horizontalpodautoscalers',
    getApisAutoscalingV1HorizontalpodautoscalersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers',
    getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers',
    postApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers',
    deleteApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers/:name',
    getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers/:name',
    putApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers/:name',
    deleteApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers/:name',
    patchApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers/:name/status',
    getApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatusHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers/:name/status',
    putApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatusHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers/:name/status',
    patchApisAutoscalingV1NamespacesNamespaceHorizontalpodautoscalersNameStatusHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/autoscaling/v1/watch/horizontalpodautoscalers',
    getApisAutoscalingV1WatchHorizontalpodautoscalersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/autoscaling/v1/watch/namespaces/:namespace/horizontalpodautoscalers',
    getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/autoscaling/v1/watch/namespaces/:namespace/horizontalpodautoscalers/:name',
    getApisAutoscalingV1WatchNamespacesNamespaceHorizontalpodautoscalersNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
