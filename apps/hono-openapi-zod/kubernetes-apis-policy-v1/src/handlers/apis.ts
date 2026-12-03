import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ namespace: z.string() })),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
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
    validator('param', z.object({ namespace: z.string() })),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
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
    validator('param', z.object({ namespace: z.string() })),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        continue: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        gracePeriodSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        orphanDependents: z.stringbool().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    validator('param', z.object({ name: z.string(), namespace: z.string() })),
    validator('query', z.object({ pretty: z.string().exactOptional() })),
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
    validator('param', z.object({ name: z.string(), namespace: z.string() })),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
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
    validator('param', z.object({ name: z.string(), namespace: z.string() })),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        gracePeriodSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ignoreStoreReadErrorWithClusterBreakingPotential: z.stringbool().exactOptional(),
        orphanDependents: z.stringbool().exactOptional(),
        propagationPolicy: z.string().exactOptional(),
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
    validator('param', z.object({ name: z.string(), namespace: z.string() })),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        force: z.stringbool().exactOptional(),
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
    validator('param', z.object({ name: z.string(), namespace: z.string() })),
    validator('query', z.object({ pretty: z.string().exactOptional() })),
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
    validator('param', z.object({ name: z.string(), namespace: z.string() })),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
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
    validator('param', z.object({ name: z.string(), namespace: z.string() })),
    validator(
      'query',
      z.object({
        pretty: z.string().exactOptional(),
        dryRun: z.string().exactOptional(),
        fieldManager: z.string().exactOptional(),
        fieldValidation: z.string().exactOptional(),
        force: z.stringbool().exactOptional(),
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
      z.object({
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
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
    validator('param', z.object({ namespace: z.string() })),
    validator(
      'query',
      z.object({
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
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
    validator('param', z.object({ name: z.string(), namespace: z.string() })),
    validator(
      'query',
      z.object({
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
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
      z.object({
        allowWatchBookmarks: z.stringbool().exactOptional(),
        continue: z.string().exactOptional(),
        fieldSelector: z.string().exactOptional(),
        labelSelector: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pretty: z.string().exactOptional(),
        resourceVersion: z.string().exactOptional(),
        resourceVersionMatch: z.string().exactOptional(),
        sendInitialEvents: z.stringbool().exactOptional(),
        shardSelector: z.string().exactOptional(),
        timeoutSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        watch: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
