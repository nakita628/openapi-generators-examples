import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  IoK8sApiSchedulingV1PriorityClassSchema,
  IoK8sApiSchedulingV1PriorityClassListSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1PatchSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

export const apisHandler = new Hono()
  .get(
    '/apis/scheduling.k8s.io/v1/',
    describeRoute({
      description: 'get available resources',
      operationId: 'getSchedulingV1APIResources',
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
      tags: ['scheduling_v1'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/scheduling.k8s.io/v1/priorityclasses',
    describeRoute({
      description: 'list or watch objects of kind PriorityClass',
      operationId: 'listSchedulingV1PriorityClass',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiSchedulingV1PriorityClassListSchema) },
            'application/cbor-seq': {
              schema: resolver(IoK8sApiSchedulingV1PriorityClassListSchema),
            },
            'application/json': { schema: resolver(IoK8sApiSchedulingV1PriorityClassListSchema) },
            'application/json;stream=watch': {
              schema: resolver(IoK8sApiSchedulingV1PriorityClassListSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiSchedulingV1PriorityClassListSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApiSchedulingV1PriorityClassListSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiSchedulingV1PriorityClassListSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['scheduling_v1'],
    }),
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
    '/apis/scheduling.k8s.io/v1/priorityclasses',
    describeRoute({
      description: 'create a PriorityClass',
      operationId: 'createSchedulingV1PriorityClass',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
            'application/json': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
            'application/json': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
            'application/json': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['scheduling_v1'],
    }),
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
    '/apis/scheduling.k8s.io/v1/priorityclasses',
    describeRoute({
      description: 'delete collection of PriorityClass',
      operationId: 'deleteSchedulingV1CollectionPriorityClass',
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
      tags: ['scheduling_v1'],
    }),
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
    '/apis/scheduling.k8s.io/v1/priorityclasses/:name',
    describeRoute({
      description: 'read the specified PriorityClass',
      operationId: 'readSchedulingV1PriorityClass',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
            'application/json': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['scheduling_v1'],
    }),
    validator('param', type({ name: 'string' })),
    validator('query', type({ 'pretty?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/scheduling.k8s.io/v1/priorityclasses/:name',
    describeRoute({
      description: 'replace the specified PriorityClass',
      operationId: 'replaceSchedulingV1PriorityClass',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
            'application/json': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
            'application/json': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['scheduling_v1'],
    }),
    validator('param', type({ name: 'string' })),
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
    '/apis/scheduling.k8s.io/v1/priorityclasses/:name',
    describeRoute({
      description: 'delete a PriorityClass',
      operationId: 'deleteSchedulingV1PriorityClass',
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
      tags: ['scheduling_v1'],
    }),
    validator('param', type({ name: 'string' })),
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
    '/apis/scheduling.k8s.io/v1/priorityclasses/:name',
    describeRoute({
      description: 'partially update the specified PriorityClass',
      operationId: 'patchSchedulingV1PriorityClass',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
            'application/json': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
            'application/json': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiSchedulingV1PriorityClassSchema) },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['scheduling_v1'],
    }),
    validator('param', type({ name: 'string' })),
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
    '/apis/scheduling.k8s.io/v1/watch/priorityclasses',
    describeRoute({
      description:
        "watch individual changes to a list of PriorityClass. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchSchedulingV1PriorityClassList',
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
      tags: ['scheduling_v1'],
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
    '/apis/scheduling.k8s.io/v1/watch/priorityclasses/:name',
    describeRoute({
      description:
        "watch changes to an object of kind PriorityClass. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchSchedulingV1PriorityClass',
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
      tags: ['scheduling_v1'],
    }),
    validator('param', type({ name: 'string' })),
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
