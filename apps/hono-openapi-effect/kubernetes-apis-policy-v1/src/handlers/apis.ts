import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
              ),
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
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetListSchema),
              ),
            },
            'application/cbor-seq': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetListSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetListSchema),
              ),
            },
            'application/json;stream=watch': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetListSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetListSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetListSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetListSchema),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['policy_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.optionalKey(Schema.String),
          allowWatchBookmarks: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          continue: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
          labelSelector: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          resourceVersion: Schema.optionalKey(Schema.String),
          resourceVersionMatch: Schema.optionalKey(Schema.String),
          sendInitialEvents: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          shardSelector: Schema.optionalKey(Schema.String),
          timeoutSeconds: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          watch: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['policy_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.optionalKey(Schema.String),
          dryRun: Schema.optionalKey(Schema.String),
          fieldManager: Schema.optionalKey(Schema.String),
          fieldValidation: Schema.optionalKey(Schema.String),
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
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['policy_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.optionalKey(Schema.String),
          continue: Schema.optionalKey(Schema.String),
          dryRun: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
          gracePeriodSeconds: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          ignoreStoreReadErrorWithClusterBreakingPotential: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          labelSelector: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          orphanDependents: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          propagationPolicy: Schema.optionalKey(Schema.String),
          resourceVersion: Schema.optionalKey(Schema.String),
          resourceVersionMatch: Schema.optionalKey(Schema.String),
          sendInitialEvents: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          shardSelector: Schema.optionalKey(Schema.String),
          timeoutSeconds: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['policy_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, namespace: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ pretty: Schema.optionalKey(Schema.String) })),
    ),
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
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['policy_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, namespace: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.optionalKey(Schema.String),
          dryRun: Schema.optionalKey(Schema.String),
          fieldManager: Schema.optionalKey(Schema.String),
          fieldValidation: Schema.optionalKey(Schema.String),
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
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema),
              ),
            },
          },
          description: 'OK',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema),
              ),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['policy_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, namespace: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.optionalKey(Schema.String),
          dryRun: Schema.optionalKey(Schema.String),
          gracePeriodSeconds: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          ignoreStoreReadErrorWithClusterBreakingPotential: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          orphanDependents: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          propagationPolicy: Schema.optionalKey(Schema.String),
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
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['policy_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, namespace: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.optionalKey(Schema.String),
          dryRun: Schema.optionalKey(Schema.String),
          fieldManager: Schema.optionalKey(Schema.String),
          fieldValidation: Schema.optionalKey(Schema.String),
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1PatchSchema)),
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
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['policy_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, namespace: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ pretty: Schema.optionalKey(Schema.String) })),
    ),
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
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['policy_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, namespace: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.optionalKey(Schema.String),
          dryRun: Schema.optionalKey(Schema.String),
          fieldManager: Schema.optionalKey(Schema.String),
          fieldValidation: Schema.optionalKey(Schema.String),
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
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetSchema),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['policy_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, namespace: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pretty: Schema.optionalKey(Schema.String),
          dryRun: Schema.optionalKey(Schema.String),
          fieldManager: Schema.optionalKey(Schema.String),
          fieldValidation: Schema.optionalKey(Schema.String),
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1PatchSchema)),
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
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetListSchema),
              ),
            },
            'application/cbor-seq': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetListSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetListSchema),
              ),
            },
            'application/json;stream=watch': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetListSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetListSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetListSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiPolicyV1PodDisruptionBudgetListSchema),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allowWatchBookmarks: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          continue: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
          labelSelector: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          pretty: Schema.optionalKey(Schema.String),
          resourceVersion: Schema.optionalKey(Schema.String),
          resourceVersionMatch: Schema.optionalKey(Schema.String),
          sendInitialEvents: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          shardSelector: Schema.optionalKey(Schema.String),
          timeoutSeconds: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          watch: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
              ),
            },
            'application/cbor-seq': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
              ),
            },
            'application/json;stream=watch': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['policy_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allowWatchBookmarks: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          continue: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
          labelSelector: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          pretty: Schema.optionalKey(Schema.String),
          resourceVersion: Schema.optionalKey(Schema.String),
          resourceVersionMatch: Schema.optionalKey(Schema.String),
          sendInitialEvents: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          shardSelector: Schema.optionalKey(Schema.String),
          timeoutSeconds: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          watch: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
              ),
            },
            'application/cbor-seq': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
              ),
            },
            'application/json;stream=watch': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['policy_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, namespace: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allowWatchBookmarks: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          continue: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
          labelSelector: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          pretty: Schema.optionalKey(Schema.String),
          resourceVersion: Schema.optionalKey(Schema.String),
          resourceVersionMatch: Schema.optionalKey(Schema.String),
          sendInitialEvents: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          shardSelector: Schema.optionalKey(Schema.String),
          timeoutSeconds: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          watch: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
              ),
            },
            'application/cbor-seq': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
              ),
            },
            'application/json;stream=watch': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allowWatchBookmarks: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          continue: Schema.optionalKey(Schema.String),
          fieldSelector: Schema.optionalKey(Schema.String),
          labelSelector: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          pretty: Schema.optionalKey(Schema.String),
          resourceVersion: Schema.optionalKey(Schema.String),
          resourceVersionMatch: Schema.optionalKey(Schema.String),
          sendInitialEvents: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          shardSelector: Schema.optionalKey(Schema.String),
          timeoutSeconds: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          watch: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
