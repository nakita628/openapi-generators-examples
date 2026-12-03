import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ namespace: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          pretty: v.string(),
          allowWatchBookmarks: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          continue: v.string(),
          fieldSelector: v.string(),
          labelSelector: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          resourceVersion: v.string(),
          resourceVersionMatch: v.string(),
          sendInitialEvents: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          shardSelector: v.string(),
          timeoutSeconds: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          watch: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
    validator('param', v.object({ namespace: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          pretty: v.string(),
          dryRun: v.string(),
          fieldManager: v.string(),
          fieldValidation: v.string(),
        }),
      ),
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
    validator('param', v.object({ namespace: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          pretty: v.string(),
          continue: v.string(),
          dryRun: v.string(),
          fieldSelector: v.string(),
          gracePeriodSeconds: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          ignoreStoreReadErrorWithClusterBreakingPotential: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          labelSelector: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          orphanDependents: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          propagationPolicy: v.string(),
          resourceVersion: v.string(),
          resourceVersionMatch: v.string(),
          sendInitialEvents: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          shardSelector: v.string(),
          timeoutSeconds: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
    validator('param', v.object({ name: v.string(), namespace: v.string() })),
    validator('query', v.partial(v.object({ pretty: v.string() }))),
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
    validator('param', v.object({ name: v.string(), namespace: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          pretty: v.string(),
          dryRun: v.string(),
          fieldManager: v.string(),
          fieldValidation: v.string(),
        }),
      ),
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
    validator('param', v.object({ name: v.string(), namespace: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          pretty: v.string(),
          dryRun: v.string(),
          gracePeriodSeconds: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          ignoreStoreReadErrorWithClusterBreakingPotential: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          orphanDependents: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          propagationPolicy: v.string(),
        }),
      ),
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
    validator('param', v.object({ name: v.string(), namespace: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          pretty: v.string(),
          dryRun: v.string(),
          fieldManager: v.string(),
          fieldValidation: v.string(),
          force: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
    validator('param', v.object({ name: v.string(), namespace: v.string() })),
    validator('query', v.partial(v.object({ pretty: v.string() }))),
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
    validator('param', v.object({ name: v.string(), namespace: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          pretty: v.string(),
          dryRun: v.string(),
          fieldManager: v.string(),
          fieldValidation: v.string(),
        }),
      ),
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
    validator('param', v.object({ name: v.string(), namespace: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          pretty: v.string(),
          dryRun: v.string(),
          fieldManager: v.string(),
          fieldValidation: v.string(),
          force: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          allowWatchBookmarks: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          continue: v.string(),
          fieldSelector: v.string(),
          labelSelector: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pretty: v.string(),
          resourceVersion: v.string(),
          resourceVersionMatch: v.string(),
          sendInitialEvents: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          shardSelector: v.string(),
          timeoutSeconds: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          watch: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
    validator('param', v.object({ namespace: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          allowWatchBookmarks: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          continue: v.string(),
          fieldSelector: v.string(),
          labelSelector: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pretty: v.string(),
          resourceVersion: v.string(),
          resourceVersionMatch: v.string(),
          sendInitialEvents: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          shardSelector: v.string(),
          timeoutSeconds: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          watch: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
    validator('param', v.object({ name: v.string(), namespace: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          allowWatchBookmarks: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          continue: v.string(),
          fieldSelector: v.string(),
          labelSelector: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pretty: v.string(),
          resourceVersion: v.string(),
          resourceVersionMatch: v.string(),
          sendInitialEvents: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          shardSelector: v.string(),
          timeoutSeconds: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          watch: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          allowWatchBookmarks: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          continue: v.string(),
          fieldSelector: v.string(),
          labelSelector: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pretty: v.string(),
          resourceVersion: v.string(),
          resourceVersionMatch: v.string(),
          sendInitialEvents: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          shardSelector: v.string(),
          timeoutSeconds: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          watch: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
