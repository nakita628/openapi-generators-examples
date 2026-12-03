import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema,
  IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1PatchSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

export const apisHandler = new Hono()
  .get(
    '/apis/autoscaling/v1/',
    describeRoute({
      description: 'get available resources',
      operationId: 'getAutoscalingV1APIResources',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['autoscaling_v1'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/autoscaling/v1/horizontalpodautoscalers',
    describeRoute({
      description: 'list or watch objects of kind HorizontalPodAutoscaler',
      operationId: 'listAutoscalingV1HorizontalPodAutoscalerForAllNamespaces',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema),
            },
            'application/cbor-seq': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema),
            },
            'application/json;stream=watch': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['autoscaling_v1'],
    }),
    validator(
      'query',
      type({
        'allowWatchBookmarks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'continue?': 'string',
        'fieldSelector?': 'string',
        'labelSelector?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pretty?': 'string',
        'resourceVersion?': 'string',
        'resourceVersionMatch?': 'string',
        'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'shardSelector?': 'string',
        'timeoutSeconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers',
    describeRoute({
      description: 'list or watch objects of kind HorizontalPodAutoscaler',
      operationId: 'listAutoscalingV1NamespacedHorizontalPodAutoscaler',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema),
            },
            'application/cbor-seq': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema),
            },
            'application/json;stream=watch': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerListSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['autoscaling_v1'],
    }),
    validator('param', type({ namespace: 'string' })),
    validator(
      'query',
      type({
        'pretty?': 'string',
        'allowWatchBookmarks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'continue?': 'string',
        'fieldSelector?': 'string',
        'labelSelector?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'resourceVersion?': 'string',
        'resourceVersionMatch?': 'string',
        'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'shardSelector?': 'string',
        'timeoutSeconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers',
    describeRoute({
      description: 'create a HorizontalPodAutoscaler',
      operationId: 'createAutoscalingV1NamespacedHorizontalPodAutoscaler',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['autoscaling_v1'],
    }),
    validator('param', type({ namespace: 'string' })),
    validator(
      'query',
      type({
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers',
    describeRoute({
      description: 'delete collection of HorizontalPodAutoscaler',
      operationId: 'deleteAutoscalingV1CollectionNamespacedHorizontalPodAutoscaler',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
            'application/json': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['autoscaling_v1'],
    }),
    validator('param', type({ namespace: 'string' })),
    validator(
      'query',
      type({
        'pretty?': 'string',
        'continue?': 'string',
        'dryRun?': 'string',
        'fieldSelector?': 'string',
        'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'labelSelector?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'propagationPolicy?': 'string',
        'resourceVersion?': 'string',
        'resourceVersionMatch?': 'string',
        'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'shardSelector?': 'string',
        'timeoutSeconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers/:name',
    describeRoute({
      description: 'read the specified HorizontalPodAutoscaler',
      operationId: 'readAutoscalingV1NamespacedHorizontalPodAutoscaler',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['autoscaling_v1'],
    }),
    validator('param', type({ name: 'string', namespace: 'string' })),
    validator('query', type({ 'pretty?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers/:name',
    describeRoute({
      description: 'replace the specified HorizontalPodAutoscaler',
      operationId: 'replaceAutoscalingV1NamespacedHorizontalPodAutoscaler',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['autoscaling_v1'],
    }),
    validator('param', type({ name: 'string', namespace: 'string' })),
    validator(
      'query',
      type({
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers/:name',
    describeRoute({
      description: 'delete a HorizontalPodAutoscaler',
      operationId: 'deleteAutoscalingV1NamespacedHorizontalPodAutoscaler',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
            'application/json': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
          },
          description: 'OK',
        },
        '202': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
            'application/json': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApimachineryPkgApisMetaV1StatusSchema) },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['autoscaling_v1'],
    }),
    validator('param', type({ name: 'string', namespace: 'string' })),
    validator(
      'query',
      type({
        'pretty?': 'string',
        'dryRun?': 'string',
        'gracePeriodSeconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ignoreStoreReadErrorWithClusterBreakingPotential?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'orphanDependents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'propagationPolicy?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers/:name',
    describeRoute({
      description: 'partially update the specified HorizontalPodAutoscaler',
      operationId: 'patchAutoscalingV1NamespacedHorizontalPodAutoscaler',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['autoscaling_v1'],
    }),
    validator('param', type({ name: 'string', namespace: 'string' })),
    validator(
      'query',
      type({
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', IoK8sApimachineryPkgApisMetaV1PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers/:name/status',
    describeRoute({
      description: 'read status of the specified HorizontalPodAutoscaler',
      operationId: 'readAutoscalingV1NamespacedHorizontalPodAutoscalerStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['autoscaling_v1'],
    }),
    validator('param', type({ name: 'string', namespace: 'string' })),
    validator('query', type({ 'pretty?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers/:name/status',
    describeRoute({
      description: 'replace status of the specified HorizontalPodAutoscaler',
      operationId: 'replaceAutoscalingV1NamespacedHorizontalPodAutoscalerStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['autoscaling_v1'],
    }),
    validator('param', type({ name: 'string', namespace: 'string' })),
    validator(
      'query',
      type({
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apis/autoscaling/v1/namespaces/:namespace/horizontalpodautoscalers/:name/status',
    describeRoute({
      description: 'partially update status of the specified HorizontalPodAutoscaler',
      operationId: 'patchAutoscalingV1NamespacedHorizontalPodAutoscalerStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApiAutoscalingV1HorizontalPodAutoscalerSchema),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['autoscaling_v1'],
    }),
    validator('param', type({ name: 'string', namespace: 'string' })),
    validator(
      'query',
      type({
        'pretty?': 'string',
        'dryRun?': 'string',
        'fieldManager?': 'string',
        'fieldValidation?': 'string',
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', IoK8sApimachineryPkgApisMetaV1PatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/autoscaling/v1/watch/horizontalpodautoscalers',
    describeRoute({
      description:
        "watch individual changes to a list of HorizontalPodAutoscaler. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAutoscalingV1HorizontalPodAutoscalerListForAllNamespaces',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/cbor-seq': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/json;stream=watch': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['autoscaling_v1'],
    }),
    validator(
      'query',
      type({
        'allowWatchBookmarks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'continue?': 'string',
        'fieldSelector?': 'string',
        'labelSelector?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pretty?': 'string',
        'resourceVersion?': 'string',
        'resourceVersionMatch?': 'string',
        'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'shardSelector?': 'string',
        'timeoutSeconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/autoscaling/v1/watch/namespaces/:namespace/horizontalpodautoscalers',
    describeRoute({
      description:
        "watch individual changes to a list of HorizontalPodAutoscaler. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAutoscalingV1NamespacedHorizontalPodAutoscalerList',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/cbor-seq': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/json;stream=watch': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['autoscaling_v1'],
    }),
    validator('param', type({ namespace: 'string' })),
    validator(
      'query',
      type({
        'allowWatchBookmarks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'continue?': 'string',
        'fieldSelector?': 'string',
        'labelSelector?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pretty?': 'string',
        'resourceVersion?': 'string',
        'resourceVersionMatch?': 'string',
        'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'shardSelector?': 'string',
        'timeoutSeconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/autoscaling/v1/watch/namespaces/:namespace/horizontalpodautoscalers/:name',
    describeRoute({
      description:
        "watch changes to an object of kind HorizontalPodAutoscaler. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchAutoscalingV1NamespacedHorizontalPodAutoscaler',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/cbor-seq': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/json': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/json;stream=watch': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
            'application/yaml': {
              schema: resolver(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['autoscaling_v1'],
    }),
    validator('param', type({ name: 'string', namespace: 'string' })),
    validator(
      'query',
      type({
        'allowWatchBookmarks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'continue?': 'string',
        'fieldSelector?': 'string',
        'labelSelector?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pretty?': 'string',
        'resourceVersion?': 'string',
        'resourceVersionMatch?': 'string',
        'sendInitialEvents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'shardSelector?': 'string',
        'timeoutSeconds?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'watch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
