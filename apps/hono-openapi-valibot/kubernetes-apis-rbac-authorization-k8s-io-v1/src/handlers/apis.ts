import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  IoK8sApiRbacV1ClusterRoleSchema,
  IoK8sApiRbacV1ClusterRoleBindingSchema,
  IoK8sApiRbacV1ClusterRoleBindingListSchema,
  IoK8sApiRbacV1ClusterRoleListSchema,
  IoK8sApiRbacV1RoleSchema,
  IoK8sApiRbacV1RoleBindingSchema,
  IoK8sApiRbacV1RoleBindingListSchema,
  IoK8sApiRbacV1RoleListSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1PatchSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

export const apisHandler = new Hono()
  .get(
    '/apis/rbac.authorization.k8s.io/v1/',
    describeRoute({
      description: 'get available resources',
      operationId: 'getRbacAuthorizationV1APIResources',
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
      tags: ['rbacAuthorization_v1'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings',
    describeRoute({
      description: 'list or watch objects of kind ClusterRoleBinding',
      operationId: 'listRbacAuthorizationV1ClusterRoleBinding',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1ClusterRoleBindingListSchema) },
            'application/cbor-seq': {
              schema: resolver(IoK8sApiRbacV1ClusterRoleBindingListSchema),
            },
            'application/json': { schema: resolver(IoK8sApiRbacV1ClusterRoleBindingListSchema) },
            'application/json;stream=watch': {
              schema: resolver(IoK8sApiRbacV1ClusterRoleBindingListSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiRbacV1ClusterRoleBindingListSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApiRbacV1ClusterRoleBindingListSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1ClusterRoleBindingListSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['rbacAuthorization_v1'],
    }),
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
    '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings',
    describeRoute({
      description: 'create a ClusterRoleBinding',
      operationId: 'createRbacAuthorizationV1ClusterRoleBinding',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1ClusterRoleBindingSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1ClusterRoleBindingSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiRbacV1ClusterRoleBindingSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1ClusterRoleBindingSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1ClusterRoleBindingSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1ClusterRoleBindingSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiRbacV1ClusterRoleBindingSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1ClusterRoleBindingSchema) },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1ClusterRoleBindingSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1ClusterRoleBindingSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiRbacV1ClusterRoleBindingSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1ClusterRoleBindingSchema) },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['rbacAuthorization_v1'],
    }),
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
    '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings',
    describeRoute({
      description: 'delete collection of ClusterRoleBinding',
      operationId: 'deleteRbacAuthorizationV1CollectionClusterRoleBinding',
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
      tags: ['rbacAuthorization_v1'],
    }),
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
    '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings/:name',
    describeRoute({
      description: 'read the specified ClusterRoleBinding',
      operationId: 'readRbacAuthorizationV1ClusterRoleBinding',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1ClusterRoleBindingSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1ClusterRoleBindingSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiRbacV1ClusterRoleBindingSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1ClusterRoleBindingSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['rbacAuthorization_v1'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator('query', v.partial(v.object({ pretty: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings/:name',
    describeRoute({
      description: 'replace the specified ClusterRoleBinding',
      operationId: 'replaceRbacAuthorizationV1ClusterRoleBinding',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1ClusterRoleBindingSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1ClusterRoleBindingSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiRbacV1ClusterRoleBindingSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1ClusterRoleBindingSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1ClusterRoleBindingSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1ClusterRoleBindingSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiRbacV1ClusterRoleBindingSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1ClusterRoleBindingSchema) },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['rbacAuthorization_v1'],
    }),
    validator('param', v.object({ name: v.string() })),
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
    '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings/:name',
    describeRoute({
      description: 'delete a ClusterRoleBinding',
      operationId: 'deleteRbacAuthorizationV1ClusterRoleBinding',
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
      tags: ['rbacAuthorization_v1'],
    }),
    validator('param', v.object({ name: v.string() })),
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
    '/apis/rbac.authorization.k8s.io/v1/clusterrolebindings/:name',
    describeRoute({
      description: 'partially update the specified ClusterRoleBinding',
      operationId: 'patchRbacAuthorizationV1ClusterRoleBinding',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1ClusterRoleBindingSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1ClusterRoleBindingSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiRbacV1ClusterRoleBindingSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1ClusterRoleBindingSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1ClusterRoleBindingSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1ClusterRoleBindingSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiRbacV1ClusterRoleBindingSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1ClusterRoleBindingSchema) },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['rbacAuthorization_v1'],
    }),
    validator('param', v.object({ name: v.string() })),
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
    '/apis/rbac.authorization.k8s.io/v1/clusterroles',
    describeRoute({
      description: 'list or watch objects of kind ClusterRole',
      operationId: 'listRbacAuthorizationV1ClusterRole',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1ClusterRoleListSchema) },
            'application/cbor-seq': { schema: resolver(IoK8sApiRbacV1ClusterRoleListSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1ClusterRoleListSchema) },
            'application/json;stream=watch': {
              schema: resolver(IoK8sApiRbacV1ClusterRoleListSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiRbacV1ClusterRoleListSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApiRbacV1ClusterRoleListSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1ClusterRoleListSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['rbacAuthorization_v1'],
    }),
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
    '/apis/rbac.authorization.k8s.io/v1/clusterroles',
    describeRoute({
      description: 'create a ClusterRole',
      operationId: 'createRbacAuthorizationV1ClusterRole',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1ClusterRoleSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1ClusterRoleSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiRbacV1ClusterRoleSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1ClusterRoleSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1ClusterRoleSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1ClusterRoleSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiRbacV1ClusterRoleSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1ClusterRoleSchema) },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1ClusterRoleSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1ClusterRoleSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiRbacV1ClusterRoleSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1ClusterRoleSchema) },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['rbacAuthorization_v1'],
    }),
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
    '/apis/rbac.authorization.k8s.io/v1/clusterroles',
    describeRoute({
      description: 'delete collection of ClusterRole',
      operationId: 'deleteRbacAuthorizationV1CollectionClusterRole',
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
      tags: ['rbacAuthorization_v1'],
    }),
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
    '/apis/rbac.authorization.k8s.io/v1/clusterroles/:name',
    describeRoute({
      description: 'read the specified ClusterRole',
      operationId: 'readRbacAuthorizationV1ClusterRole',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1ClusterRoleSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1ClusterRoleSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiRbacV1ClusterRoleSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1ClusterRoleSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['rbacAuthorization_v1'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator('query', v.partial(v.object({ pretty: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/rbac.authorization.k8s.io/v1/clusterroles/:name',
    describeRoute({
      description: 'replace the specified ClusterRole',
      operationId: 'replaceRbacAuthorizationV1ClusterRole',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1ClusterRoleSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1ClusterRoleSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiRbacV1ClusterRoleSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1ClusterRoleSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1ClusterRoleSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1ClusterRoleSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiRbacV1ClusterRoleSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1ClusterRoleSchema) },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['rbacAuthorization_v1'],
    }),
    validator('param', v.object({ name: v.string() })),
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
    '/apis/rbac.authorization.k8s.io/v1/clusterroles/:name',
    describeRoute({
      description: 'delete a ClusterRole',
      operationId: 'deleteRbacAuthorizationV1ClusterRole',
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
      tags: ['rbacAuthorization_v1'],
    }),
    validator('param', v.object({ name: v.string() })),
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
    '/apis/rbac.authorization.k8s.io/v1/clusterroles/:name',
    describeRoute({
      description: 'partially update the specified ClusterRole',
      operationId: 'patchRbacAuthorizationV1ClusterRole',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1ClusterRoleSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1ClusterRoleSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiRbacV1ClusterRoleSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1ClusterRoleSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1ClusterRoleSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1ClusterRoleSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiRbacV1ClusterRoleSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1ClusterRoleSchema) },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['rbacAuthorization_v1'],
    }),
    validator('param', v.object({ name: v.string() })),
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
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/rolebindings',
    describeRoute({
      description: 'list or watch objects of kind RoleBinding',
      operationId: 'listRbacAuthorizationV1NamespacedRoleBinding',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1RoleBindingListSchema) },
            'application/cbor-seq': { schema: resolver(IoK8sApiRbacV1RoleBindingListSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1RoleBindingListSchema) },
            'application/json;stream=watch': {
              schema: resolver(IoK8sApiRbacV1RoleBindingListSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiRbacV1RoleBindingListSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApiRbacV1RoleBindingListSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1RoleBindingListSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['rbacAuthorization_v1'],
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
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/rolebindings',
    describeRoute({
      description: 'create a RoleBinding',
      operationId: 'createRbacAuthorizationV1NamespacedRoleBinding',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1RoleBindingSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1RoleBindingSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiRbacV1RoleBindingSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1RoleBindingSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1RoleBindingSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1RoleBindingSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiRbacV1RoleBindingSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1RoleBindingSchema) },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1RoleBindingSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1RoleBindingSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiRbacV1RoleBindingSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1RoleBindingSchema) },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['rbacAuthorization_v1'],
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
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/rolebindings',
    describeRoute({
      description: 'delete collection of RoleBinding',
      operationId: 'deleteRbacAuthorizationV1CollectionNamespacedRoleBinding',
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
      tags: ['rbacAuthorization_v1'],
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
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/rolebindings/:name',
    describeRoute({
      description: 'read the specified RoleBinding',
      operationId: 'readRbacAuthorizationV1NamespacedRoleBinding',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1RoleBindingSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1RoleBindingSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiRbacV1RoleBindingSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1RoleBindingSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['rbacAuthorization_v1'],
    }),
    validator('param', v.object({ name: v.string(), namespace: v.string() })),
    validator('query', v.partial(v.object({ pretty: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/rolebindings/:name',
    describeRoute({
      description: 'replace the specified RoleBinding',
      operationId: 'replaceRbacAuthorizationV1NamespacedRoleBinding',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1RoleBindingSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1RoleBindingSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiRbacV1RoleBindingSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1RoleBindingSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1RoleBindingSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1RoleBindingSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiRbacV1RoleBindingSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1RoleBindingSchema) },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['rbacAuthorization_v1'],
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
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/rolebindings/:name',
    describeRoute({
      description: 'delete a RoleBinding',
      operationId: 'deleteRbacAuthorizationV1NamespacedRoleBinding',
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
      tags: ['rbacAuthorization_v1'],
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
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/rolebindings/:name',
    describeRoute({
      description: 'partially update the specified RoleBinding',
      operationId: 'patchRbacAuthorizationV1NamespacedRoleBinding',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1RoleBindingSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1RoleBindingSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiRbacV1RoleBindingSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1RoleBindingSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1RoleBindingSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1RoleBindingSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiRbacV1RoleBindingSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1RoleBindingSchema) },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['rbacAuthorization_v1'],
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
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/roles',
    describeRoute({
      description: 'list or watch objects of kind Role',
      operationId: 'listRbacAuthorizationV1NamespacedRole',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1RoleListSchema) },
            'application/cbor-seq': { schema: resolver(IoK8sApiRbacV1RoleListSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1RoleListSchema) },
            'application/json;stream=watch': { schema: resolver(IoK8sApiRbacV1RoleListSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiRbacV1RoleListSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApiRbacV1RoleListSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1RoleListSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['rbacAuthorization_v1'],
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
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/roles',
    describeRoute({
      description: 'create a Role',
      operationId: 'createRbacAuthorizationV1NamespacedRole',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1RoleSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1RoleSchema) },
            'application/vnd.kubernetes.protobuf': { schema: resolver(IoK8sApiRbacV1RoleSchema) },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1RoleSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1RoleSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1RoleSchema) },
            'application/vnd.kubernetes.protobuf': { schema: resolver(IoK8sApiRbacV1RoleSchema) },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1RoleSchema) },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1RoleSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1RoleSchema) },
            'application/vnd.kubernetes.protobuf': { schema: resolver(IoK8sApiRbacV1RoleSchema) },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1RoleSchema) },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['rbacAuthorization_v1'],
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
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/roles',
    describeRoute({
      description: 'delete collection of Role',
      operationId: 'deleteRbacAuthorizationV1CollectionNamespacedRole',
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
      tags: ['rbacAuthorization_v1'],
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
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/roles/:name',
    describeRoute({
      description: 'read the specified Role',
      operationId: 'readRbacAuthorizationV1NamespacedRole',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1RoleSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1RoleSchema) },
            'application/vnd.kubernetes.protobuf': { schema: resolver(IoK8sApiRbacV1RoleSchema) },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1RoleSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['rbacAuthorization_v1'],
    }),
    validator('param', v.object({ name: v.string(), namespace: v.string() })),
    validator('query', v.partial(v.object({ pretty: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/roles/:name',
    describeRoute({
      description: 'replace the specified Role',
      operationId: 'replaceRbacAuthorizationV1NamespacedRole',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1RoleSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1RoleSchema) },
            'application/vnd.kubernetes.protobuf': { schema: resolver(IoK8sApiRbacV1RoleSchema) },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1RoleSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1RoleSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1RoleSchema) },
            'application/vnd.kubernetes.protobuf': { schema: resolver(IoK8sApiRbacV1RoleSchema) },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1RoleSchema) },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['rbacAuthorization_v1'],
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
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/roles/:name',
    describeRoute({
      description: 'delete a Role',
      operationId: 'deleteRbacAuthorizationV1NamespacedRole',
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
      tags: ['rbacAuthorization_v1'],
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
    '/apis/rbac.authorization.k8s.io/v1/namespaces/:namespace/roles/:name',
    describeRoute({
      description: 'partially update the specified Role',
      operationId: 'patchRbacAuthorizationV1NamespacedRole',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1RoleSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1RoleSchema) },
            'application/vnd.kubernetes.protobuf': { schema: resolver(IoK8sApiRbacV1RoleSchema) },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1RoleSchema) },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1RoleSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1RoleSchema) },
            'application/vnd.kubernetes.protobuf': { schema: resolver(IoK8sApiRbacV1RoleSchema) },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1RoleSchema) },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['rbacAuthorization_v1'],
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
    '/apis/rbac.authorization.k8s.io/v1/rolebindings',
    describeRoute({
      description: 'list or watch objects of kind RoleBinding',
      operationId: 'listRbacAuthorizationV1RoleBindingForAllNamespaces',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1RoleBindingListSchema) },
            'application/cbor-seq': { schema: resolver(IoK8sApiRbacV1RoleBindingListSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1RoleBindingListSchema) },
            'application/json;stream=watch': {
              schema: resolver(IoK8sApiRbacV1RoleBindingListSchema),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiRbacV1RoleBindingListSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApiRbacV1RoleBindingListSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1RoleBindingListSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['rbacAuthorization_v1'],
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
    '/apis/rbac.authorization.k8s.io/v1/roles',
    describeRoute({
      description: 'list or watch objects of kind Role',
      operationId: 'listRbacAuthorizationV1RoleForAllNamespaces',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(IoK8sApiRbacV1RoleListSchema) },
            'application/cbor-seq': { schema: resolver(IoK8sApiRbacV1RoleListSchema) },
            'application/json': { schema: resolver(IoK8sApiRbacV1RoleListSchema) },
            'application/json;stream=watch': { schema: resolver(IoK8sApiRbacV1RoleListSchema) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(IoK8sApiRbacV1RoleListSchema),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(IoK8sApiRbacV1RoleListSchema),
            },
            'application/yaml': { schema: resolver(IoK8sApiRbacV1RoleListSchema) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['rbacAuthorization_v1'],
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
    '/apis/rbac.authorization.k8s.io/v1/watch/clusterrolebindings',
    describeRoute({
      description:
        "watch individual changes to a list of ClusterRoleBinding. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchRbacAuthorizationV1ClusterRoleBindingList',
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
      tags: ['rbacAuthorization_v1'],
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
    '/apis/rbac.authorization.k8s.io/v1/watch/clusterrolebindings/:name',
    describeRoute({
      description:
        "watch changes to an object of kind ClusterRoleBinding. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchRbacAuthorizationV1ClusterRoleBinding',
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
      tags: ['rbacAuthorization_v1'],
    }),
    validator('param', v.object({ name: v.string() })),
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
    '/apis/rbac.authorization.k8s.io/v1/watch/clusterroles',
    describeRoute({
      description:
        "watch individual changes to a list of ClusterRole. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchRbacAuthorizationV1ClusterRoleList',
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
      tags: ['rbacAuthorization_v1'],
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
    '/apis/rbac.authorization.k8s.io/v1/watch/clusterroles/:name',
    describeRoute({
      description:
        "watch changes to an object of kind ClusterRole. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchRbacAuthorizationV1ClusterRole',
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
      tags: ['rbacAuthorization_v1'],
    }),
    validator('param', v.object({ name: v.string() })),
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
    '/apis/rbac.authorization.k8s.io/v1/watch/namespaces/:namespace/rolebindings',
    describeRoute({
      description:
        "watch individual changes to a list of RoleBinding. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchRbacAuthorizationV1NamespacedRoleBindingList',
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
      tags: ['rbacAuthorization_v1'],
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
    '/apis/rbac.authorization.k8s.io/v1/watch/namespaces/:namespace/rolebindings/:name',
    describeRoute({
      description:
        "watch changes to an object of kind RoleBinding. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchRbacAuthorizationV1NamespacedRoleBinding',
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
      tags: ['rbacAuthorization_v1'],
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
    '/apis/rbac.authorization.k8s.io/v1/watch/namespaces/:namespace/roles',
    describeRoute({
      description:
        "watch individual changes to a list of Role. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchRbacAuthorizationV1NamespacedRoleList',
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
      tags: ['rbacAuthorization_v1'],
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
    '/apis/rbac.authorization.k8s.io/v1/watch/namespaces/:namespace/roles/:name',
    describeRoute({
      description:
        "watch changes to an object of kind Role. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchRbacAuthorizationV1NamespacedRole',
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
      tags: ['rbacAuthorization_v1'],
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
    '/apis/rbac.authorization.k8s.io/v1/watch/rolebindings',
    describeRoute({
      description:
        "watch individual changes to a list of RoleBinding. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchRbacAuthorizationV1RoleBindingListForAllNamespaces',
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
      tags: ['rbacAuthorization_v1'],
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
    '/apis/rbac.authorization.k8s.io/v1/watch/roles',
    describeRoute({
      description:
        "watch individual changes to a list of Role. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchRbacAuthorizationV1RoleListForAllNamespaces',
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
      tags: ['rbacAuthorization_v1'],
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
