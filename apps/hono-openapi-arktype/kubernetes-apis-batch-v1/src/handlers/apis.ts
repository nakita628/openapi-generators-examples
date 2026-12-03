import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  IoK8sApiBatchV1CronJobSchema,
  IoK8sApiBatchV1CronJobListSchema,
  IoK8sApiBatchV1JobSchema,
  IoK8sApiBatchV1JobListSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1PatchSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

export const apisHandler = new Hono()
  .get(
    '/apis/batch/v1/',
    describeRoute({
      description: 'get available resources',
      operationId: 'getBatchV1APIResources',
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
      tags: ['batch_v1'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/batch/v1/cronjobs',
    describeRoute({
      description: 'list or watch objects of kind CronJob',
      operationId: 'listBatchV1CronJobForAllNamespaces',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiBatchV1CronJobListSchema) },
            'application/cbor-seq': { schema: resolver(IoK8sApiBatchV1CronJobListSchema) },
            'application/json': { schema: resolver(IoK8sApiBatchV1CronJobListSchema) },
            'application/json;stream=watch': { schema: resolver(IoK8sApiBatchV1CronJobListSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiBatchV1CronJobListSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApiBatchV1CronJobListSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiBatchV1CronJobListSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['batch_v1'],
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
    '/apis/batch/v1/jobs',
    describeRoute({
      description: 'list or watch objects of kind Job',
      operationId: 'listBatchV1JobForAllNamespaces',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiBatchV1JobListSchema) },
            'application/cbor-seq': { schema: resolver(IoK8sApiBatchV1JobListSchema) },
            'application/json': { schema: resolver(IoK8sApiBatchV1JobListSchema) },
            'application/json;stream=watch': { schema: resolver(IoK8sApiBatchV1JobListSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiBatchV1JobListSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApiBatchV1JobListSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiBatchV1JobListSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['batch_v1'],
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
    '/apis/batch/v1/namespaces/:namespace/cronjobs',
    describeRoute({
      description: 'list or watch objects of kind CronJob',
      operationId: 'listBatchV1NamespacedCronJob',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiBatchV1CronJobListSchema) },
            'application/cbor-seq': { schema: resolver(IoK8sApiBatchV1CronJobListSchema) },
            'application/json': { schema: resolver(IoK8sApiBatchV1CronJobListSchema) },
            'application/json;stream=watch': { schema: resolver(IoK8sApiBatchV1CronJobListSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiBatchV1CronJobListSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApiBatchV1CronJobListSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiBatchV1CronJobListSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['batch_v1'],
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
    '/apis/batch/v1/namespaces/:namespace/cronjobs',
    describeRoute({
      description: 'create a CronJob',
      operationId: 'createBatchV1NamespacedCronJob',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
            'application/json': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiBatchV1CronJobSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
            'application/json': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiBatchV1CronJobSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
            'application/json': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiBatchV1CronJobSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['batch_v1'],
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
    '/apis/batch/v1/namespaces/:namespace/cronjobs',
    describeRoute({
      description: 'delete collection of CronJob',
      operationId: 'deleteBatchV1CollectionNamespacedCronJob',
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
      tags: ['batch_v1'],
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
    '/apis/batch/v1/namespaces/:namespace/cronjobs/:name',
    describeRoute({
      description: 'read the specified CronJob',
      operationId: 'readBatchV1NamespacedCronJob',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
            'application/json': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiBatchV1CronJobSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['batch_v1'],
    }),
    validator('param', type({ name: 'string', namespace: 'string' })),
    validator('query', type({ 'pretty?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/batch/v1/namespaces/:namespace/cronjobs/:name',
    describeRoute({
      description: 'replace the specified CronJob',
      operationId: 'replaceBatchV1NamespacedCronJob',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
            'application/json': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiBatchV1CronJobSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
            'application/json': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiBatchV1CronJobSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['batch_v1'],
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
    '/apis/batch/v1/namespaces/:namespace/cronjobs/:name',
    describeRoute({
      description: 'delete a CronJob',
      operationId: 'deleteBatchV1NamespacedCronJob',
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
      tags: ['batch_v1'],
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
    '/apis/batch/v1/namespaces/:namespace/cronjobs/:name',
    describeRoute({
      description: 'partially update the specified CronJob',
      operationId: 'patchBatchV1NamespacedCronJob',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
            'application/json': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiBatchV1CronJobSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
            'application/json': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiBatchV1CronJobSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['batch_v1'],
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
    '/apis/batch/v1/namespaces/:namespace/cronjobs/:name/status',
    describeRoute({
      description: 'read status of the specified CronJob',
      operationId: 'readBatchV1NamespacedCronJobStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
            'application/json': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiBatchV1CronJobSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['batch_v1'],
    }),
    validator('param', type({ name: 'string', namespace: 'string' })),
    validator('query', type({ 'pretty?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/batch/v1/namespaces/:namespace/cronjobs/:name/status',
    describeRoute({
      description: 'replace status of the specified CronJob',
      operationId: 'replaceBatchV1NamespacedCronJobStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
            'application/json': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiBatchV1CronJobSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
            'application/json': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiBatchV1CronJobSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['batch_v1'],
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
    '/apis/batch/v1/namespaces/:namespace/cronjobs/:name/status',
    describeRoute({
      description: 'partially update status of the specified CronJob',
      operationId: 'patchBatchV1NamespacedCronJobStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
            'application/json': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiBatchV1CronJobSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
            'application/json': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiBatchV1CronJobSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiBatchV1CronJobSchema) },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['batch_v1'],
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
    '/apis/batch/v1/namespaces/:namespace/jobs',
    describeRoute({
      description: 'list or watch objects of kind Job',
      operationId: 'listBatchV1NamespacedJob',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiBatchV1JobListSchema) },
            'application/cbor-seq': { schema: resolver(IoK8sApiBatchV1JobListSchema) },
            'application/json': { schema: resolver(IoK8sApiBatchV1JobListSchema) },
            'application/json;stream=watch': { schema: resolver(IoK8sApiBatchV1JobListSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiBatchV1JobListSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApiBatchV1JobListSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiBatchV1JobListSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['batch_v1'],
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
    '/apis/batch/v1/namespaces/:namespace/jobs',
    describeRoute({
      description: 'create a Job',
      operationId: 'createBatchV1NamespacedJob',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/json': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/vnd.kubernetes.protobuf': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/yaml': { schema: resolver(IoK8sApiBatchV1JobSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/json': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/vnd.kubernetes.protobuf': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/yaml': { schema: resolver(IoK8sApiBatchV1JobSchema) },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/json': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/vnd.kubernetes.protobuf': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/yaml': { schema: resolver(IoK8sApiBatchV1JobSchema) },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['batch_v1'],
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
    '/apis/batch/v1/namespaces/:namespace/jobs',
    describeRoute({
      description: 'delete collection of Job',
      operationId: 'deleteBatchV1CollectionNamespacedJob',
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
      tags: ['batch_v1'],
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
    '/apis/batch/v1/namespaces/:namespace/jobs/:name',
    describeRoute({
      description: 'read the specified Job',
      operationId: 'readBatchV1NamespacedJob',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/json': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/vnd.kubernetes.protobuf': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/yaml': { schema: resolver(IoK8sApiBatchV1JobSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['batch_v1'],
    }),
    validator('param', type({ name: 'string', namespace: 'string' })),
    validator('query', type({ 'pretty?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/batch/v1/namespaces/:namespace/jobs/:name',
    describeRoute({
      description: 'replace the specified Job',
      operationId: 'replaceBatchV1NamespacedJob',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/json': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/vnd.kubernetes.protobuf': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/yaml': { schema: resolver(IoK8sApiBatchV1JobSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/json': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/vnd.kubernetes.protobuf': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/yaml': { schema: resolver(IoK8sApiBatchV1JobSchema) },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['batch_v1'],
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
    '/apis/batch/v1/namespaces/:namespace/jobs/:name',
    describeRoute({
      description: 'delete a Job',
      operationId: 'deleteBatchV1NamespacedJob',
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
      tags: ['batch_v1'],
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
    '/apis/batch/v1/namespaces/:namespace/jobs/:name',
    describeRoute({
      description: 'partially update the specified Job',
      operationId: 'patchBatchV1NamespacedJob',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/json': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/vnd.kubernetes.protobuf': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/yaml': { schema: resolver(IoK8sApiBatchV1JobSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/json': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/vnd.kubernetes.protobuf': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/yaml': { schema: resolver(IoK8sApiBatchV1JobSchema) },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['batch_v1'],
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
    '/apis/batch/v1/namespaces/:namespace/jobs/:name/status',
    describeRoute({
      description: 'read status of the specified Job',
      operationId: 'readBatchV1NamespacedJobStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/json': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/vnd.kubernetes.protobuf': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/yaml': { schema: resolver(IoK8sApiBatchV1JobSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['batch_v1'],
    }),
    validator('param', type({ name: 'string', namespace: 'string' })),
    validator('query', type({ 'pretty?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/batch/v1/namespaces/:namespace/jobs/:name/status',
    describeRoute({
      description: 'replace status of the specified Job',
      operationId: 'replaceBatchV1NamespacedJobStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/json': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/vnd.kubernetes.protobuf': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/yaml': { schema: resolver(IoK8sApiBatchV1JobSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/json': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/vnd.kubernetes.protobuf': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/yaml': { schema: resolver(IoK8sApiBatchV1JobSchema) },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['batch_v1'],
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
    '/apis/batch/v1/namespaces/:namespace/jobs/:name/status',
    describeRoute({
      description: 'partially update status of the specified Job',
      operationId: 'patchBatchV1NamespacedJobStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/json': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/vnd.kubernetes.protobuf': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/yaml': { schema: resolver(IoK8sApiBatchV1JobSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/json': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/vnd.kubernetes.protobuf': { schema: resolver(IoK8sApiBatchV1JobSchema) },
            'application/yaml': { schema: resolver(IoK8sApiBatchV1JobSchema) },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['batch_v1'],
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
    '/apis/batch/v1/watch/cronjobs',
    describeRoute({
      description:
        "watch individual changes to a list of CronJob. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchBatchV1CronJobListForAllNamespaces',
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
      tags: ['batch_v1'],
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
    '/apis/batch/v1/watch/jobs',
    describeRoute({
      description:
        "watch individual changes to a list of Job. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchBatchV1JobListForAllNamespaces',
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
      tags: ['batch_v1'],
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
    '/apis/batch/v1/watch/namespaces/:namespace/cronjobs',
    describeRoute({
      description:
        "watch individual changes to a list of CronJob. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchBatchV1NamespacedCronJobList',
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
      tags: ['batch_v1'],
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
    '/apis/batch/v1/watch/namespaces/:namespace/cronjobs/:name',
    describeRoute({
      description:
        "watch changes to an object of kind CronJob. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchBatchV1NamespacedCronJob',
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
      tags: ['batch_v1'],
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
  .get(
    '/apis/batch/v1/watch/namespaces/:namespace/jobs',
    describeRoute({
      description:
        "watch individual changes to a list of Job. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchBatchV1NamespacedJobList',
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
      tags: ['batch_v1'],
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
    '/apis/batch/v1/watch/namespaces/:namespace/jobs/:name',
    describeRoute({
      description:
        "watch changes to an object of kind Job. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchBatchV1NamespacedJob',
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
      tags: ['batch_v1'],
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
