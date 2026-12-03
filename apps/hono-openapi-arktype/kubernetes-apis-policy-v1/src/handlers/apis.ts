import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  IoK8sApiPolicyV1PodDisruptionBudgetSchema,
  IoK8sApiPolicyV1PodDisruptionBudgetListSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1PatchSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

export const apisHandler = new Hono()
  .get(
    '/apis/policy/v1/',
    describeRoute({
      description: 'get available resources',
      operationId: 'getPolicyV1APIResources',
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
      tags: ['policy_v1'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/policy/v1/namespaces/:namespace/poddisruptionbudgets',
    describeRoute({
      description: 'list or watch objects of kind PodDisruptionBudget',
      operationId: 'listPolicyV1NamespacedPodDisruptionBudget',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetListSchema) },
            'application/cbor-seq': {
              schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetListSchema),
            },
            'application/json': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetListSchema) },
            'application/json;stream=watch': {
              schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetListSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetListSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetListSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetListSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['policy_v1'],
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
    '/apis/policy/v1/namespaces/:namespace/poddisruptionbudgets',
    describeRoute({
      description: 'create a PodDisruptionBudget',
      operationId: 'createPolicyV1NamespacedPodDisruptionBudget',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
            'application/json': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
            'application/json': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
            'application/json': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['policy_v1'],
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
    '/apis/policy/v1/namespaces/:namespace/poddisruptionbudgets',
    describeRoute({
      description: 'delete collection of PodDisruptionBudget',
      operationId: 'deletePolicyV1CollectionNamespacedPodDisruptionBudget',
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
      tags: ['policy_v1'],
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
    '/apis/policy/v1/namespaces/:namespace/poddisruptionbudgets/:name',
    describeRoute({
      description: 'read the specified PodDisruptionBudget',
      operationId: 'readPolicyV1NamespacedPodDisruptionBudget',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
            'application/json': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['policy_v1'],
    }),
    validator('param', type({ name: 'string', namespace: 'string' })),
    validator('query', type({ 'pretty?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/policy/v1/namespaces/:namespace/poddisruptionbudgets/:name',
    describeRoute({
      description: 'replace the specified PodDisruptionBudget',
      operationId: 'replacePolicyV1NamespacedPodDisruptionBudget',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
            'application/json': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
            'application/json': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['policy_v1'],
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
    '/apis/policy/v1/namespaces/:namespace/poddisruptionbudgets/:name',
    describeRoute({
      description: 'delete a PodDisruptionBudget',
      operationId: 'deletePolicyV1NamespacedPodDisruptionBudget',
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
      tags: ['policy_v1'],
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
    '/apis/policy/v1/namespaces/:namespace/poddisruptionbudgets/:name',
    describeRoute({
      description: 'partially update the specified PodDisruptionBudget',
      operationId: 'patchPolicyV1NamespacedPodDisruptionBudget',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
            'application/json': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
            'application/json': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['policy_v1'],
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
    '/apis/policy/v1/namespaces/:namespace/poddisruptionbudgets/:name/status',
    describeRoute({
      description: 'read status of the specified PodDisruptionBudget',
      operationId: 'readPolicyV1NamespacedPodDisruptionBudgetStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
            'application/json': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['policy_v1'],
    }),
    validator('param', type({ name: 'string', namespace: 'string' })),
    validator('query', type({ 'pretty?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/policy/v1/namespaces/:namespace/poddisruptionbudgets/:name/status',
    describeRoute({
      description: 'replace status of the specified PodDisruptionBudget',
      operationId: 'replacePolicyV1NamespacedPodDisruptionBudgetStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
            'application/json': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
            'application/json': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['policy_v1'],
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
    '/apis/policy/v1/namespaces/:namespace/poddisruptionbudgets/:name/status',
    describeRoute({
      description: 'partially update status of the specified PodDisruptionBudget',
      operationId: 'patchPolicyV1NamespacedPodDisruptionBudgetStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
            'application/json': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
            'application/json': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetSchema) },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['policy_v1'],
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
    '/apis/policy/v1/poddisruptionbudgets',
    describeRoute({
      description: 'list or watch objects of kind PodDisruptionBudget',
      operationId: 'listPolicyV1PodDisruptionBudgetForAllNamespaces',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetListSchema) },
            'application/cbor-seq': {
              schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetListSchema),
            },
            'application/json': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetListSchema) },
            'application/json;stream=watch': {
              schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetListSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetListSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetListSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiPolicyV1PodDisruptionBudgetListSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['policy_v1'],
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
    '/apis/policy/v1/watch/namespaces/:namespace/poddisruptionbudgets',
    describeRoute({
      description:
        "watch individual changes to a list of PodDisruptionBudget. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchPolicyV1NamespacedPodDisruptionBudgetList',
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
      tags: ['policy_v1'],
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
    '/apis/policy/v1/watch/namespaces/:namespace/poddisruptionbudgets/:name',
    describeRoute({
      description:
        "watch changes to an object of kind PodDisruptionBudget. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchPolicyV1NamespacedPodDisruptionBudget',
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
      tags: ['policy_v1'],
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
    '/apis/policy/v1/watch/poddisruptionbudgets',
    describeRoute({
      description:
        "watch individual changes to a list of PodDisruptionBudget. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchPolicyV1PodDisruptionBudgetListForAllNamespaces',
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
      tags: ['policy_v1'],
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
