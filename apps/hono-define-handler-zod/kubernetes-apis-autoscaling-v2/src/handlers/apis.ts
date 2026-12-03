import { Hono } from 'hono'
import {
  getApisAutoscalingV2IndexHandler,
  getApisAutoscalingV2HorizontalpodautoscalersHandler,
  getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersHandler,
  postApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersHandler,
  deleteApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersHandler,
  getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameHandler,
  putApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameHandler,
  deleteApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameHandler,
  patchApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameHandler,
  getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatusHandler,
  putApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatusHandler,
  patchApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatusHandler,
  getApisAutoscalingV2WatchHorizontalpodautoscalersHandler,
  getApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalersHandler,
  getApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalersNameHandler,
} from '../routes'

export const apisHandler = new Hono()
  .get(
    '/apis/autoscaling/v2/',
    getApisAutoscalingV2IndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/autoscaling/v2/horizontalpodautoscalers',
    getApisAutoscalingV2HorizontalpodautoscalersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/autoscaling/v2/namespaces/:namespace/horizontalpodautoscalers',
    getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/apis/autoscaling/v2/namespaces/:namespace/horizontalpodautoscalers',
    postApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/autoscaling/v2/namespaces/:namespace/horizontalpodautoscalers',
    deleteApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/autoscaling/v2/namespaces/:namespace/horizontalpodautoscalers/:name',
    getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/autoscaling/v2/namespaces/:namespace/horizontalpodautoscalers/:name',
    putApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/apis/autoscaling/v2/namespaces/:namespace/horizontalpodautoscalers/:name',
    deleteApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/autoscaling/v2/namespaces/:namespace/horizontalpodautoscalers/:name',
    patchApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/autoscaling/v2/namespaces/:namespace/horizontalpodautoscalers/:name/status',
    getApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatusHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/apis/autoscaling/v2/namespaces/:namespace/horizontalpodautoscalers/:name/status',
    putApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatusHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/apis/autoscaling/v2/namespaces/:namespace/horizontalpodautoscalers/:name/status',
    patchApisAutoscalingV2NamespacesNamespaceHorizontalpodautoscalersNameStatusHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/autoscaling/v2/watch/horizontalpodautoscalers',
    getApisAutoscalingV2WatchHorizontalpodautoscalersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/apis/autoscaling/v2/watch/namespaces/:namespace/horizontalpodautoscalers',
    getApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalersHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/apis/autoscaling/v2/watch/namespaces/:namespace/horizontalpodautoscalers/:name',
    getApisAutoscalingV2WatchNamespacesNamespaceHorizontalpodautoscalersNameHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
