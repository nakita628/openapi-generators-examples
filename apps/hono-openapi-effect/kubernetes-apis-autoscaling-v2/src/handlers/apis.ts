import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema,
  IoK8sApiAutoscalingV2HorizontalPodAutoscalerListSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1PatchSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

export const apisHandler = new Hono()
  .get(
    '/apis/autoscaling/v2/',
    describeRoute({
      description: 'get available resources',
      operationId: 'getAutoscalingV2APIResources',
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
      tags: ['autoscaling_v2'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/autoscaling/v2/horizontalpodautoscalers',
    describeRoute({
      description: 'list or watch objects of kind HorizontalPodAutoscaler',
      operationId: 'listAutoscalingV2HorizontalPodAutoscalerForAllNamespaces',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerListSchema),
              ),
            },
            'application/cbor-seq': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerListSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerListSchema),
              ),
            },
            'application/json;stream=watch': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerListSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerListSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerListSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerListSchema),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['autoscaling_v2'],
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
    '/apis/autoscaling/v2/namespaces/:namespace/horizontalpodautoscalers',
    describeRoute({
      description: 'list or watch objects of kind HorizontalPodAutoscaler',
      operationId: 'listAutoscalingV2NamespacedHorizontalPodAutoscaler',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerListSchema),
              ),
            },
            'application/cbor-seq': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerListSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerListSchema),
              ),
            },
            'application/json;stream=watch': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerListSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerListSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerListSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerListSchema),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['autoscaling_v2'],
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
    '/apis/autoscaling/v2/namespaces/:namespace/horizontalpodautoscalers',
    describeRoute({
      description: 'create a HorizontalPodAutoscaler',
      operationId: 'createAutoscalingV2NamespacedHorizontalPodAutoscaler',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['autoscaling_v2'],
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
    '/apis/autoscaling/v2/namespaces/:namespace/horizontalpodautoscalers',
    describeRoute({
      description: 'delete collection of HorizontalPodAutoscaler',
      operationId: 'deleteAutoscalingV2CollectionNamespacedHorizontalPodAutoscaler',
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
      tags: ['autoscaling_v2'],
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
    '/apis/autoscaling/v2/namespaces/:namespace/horizontalpodautoscalers/:name',
    describeRoute({
      description: 'read the specified HorizontalPodAutoscaler',
      operationId: 'readAutoscalingV2NamespacedHorizontalPodAutoscaler',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['autoscaling_v2'],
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
    '/apis/autoscaling/v2/namespaces/:namespace/horizontalpodautoscalers/:name',
    describeRoute({
      description: 'replace the specified HorizontalPodAutoscaler',
      operationId: 'replaceAutoscalingV2NamespacedHorizontalPodAutoscaler',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['autoscaling_v2'],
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
    '/apis/autoscaling/v2/namespaces/:namespace/horizontalpodautoscalers/:name',
    describeRoute({
      description: 'delete a HorizontalPodAutoscaler',
      operationId: 'deleteAutoscalingV2NamespacedHorizontalPodAutoscaler',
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
      tags: ['autoscaling_v2'],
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
    '/apis/autoscaling/v2/namespaces/:namespace/horizontalpodautoscalers/:name',
    describeRoute({
      description: 'partially update the specified HorizontalPodAutoscaler',
      operationId: 'patchAutoscalingV2NamespacedHorizontalPodAutoscaler',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['autoscaling_v2'],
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
    '/apis/autoscaling/v2/namespaces/:namespace/horizontalpodautoscalers/:name/status',
    describeRoute({
      description: 'read status of the specified HorizontalPodAutoscaler',
      operationId: 'readAutoscalingV2NamespacedHorizontalPodAutoscalerStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['autoscaling_v2'],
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
    '/apis/autoscaling/v2/namespaces/:namespace/horizontalpodautoscalers/:name/status',
    describeRoute({
      description: 'replace status of the specified HorizontalPodAutoscaler',
      operationId: 'replaceAutoscalingV2NamespacedHorizontalPodAutoscalerStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['autoscaling_v2'],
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
    '/apis/autoscaling/v2/namespaces/:namespace/horizontalpodautoscalers/:name/status',
    describeRoute({
      description: 'partially update status of the specified HorizontalPodAutoscaler',
      operationId: 'patchAutoscalingV2NamespacedHorizontalPodAutoscalerStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAutoscalingV2HorizontalPodAutoscalerSchema),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['autoscaling_v2'],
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
    '/apis/autoscaling/v2/watch/horizontalpodautoscalers',
    describeRoute({
      description:
        "watch individual changes to a list of HorizontalPodAutoscaler. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAutoscalingV2HorizontalPodAutoscalerListForAllNamespaces',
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
      tags: ['autoscaling_v2'],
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
    '/apis/autoscaling/v2/watch/namespaces/:namespace/horizontalpodautoscalers',
    describeRoute({
      description:
        "watch individual changes to a list of HorizontalPodAutoscaler. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAutoscalingV2NamespacedHorizontalPodAutoscalerList',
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
      tags: ['autoscaling_v2'],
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
    '/apis/autoscaling/v2/watch/namespaces/:namespace/horizontalpodautoscalers/:name',
    describeRoute({
      description:
        "watch changes to an object of kind HorizontalPodAutoscaler. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchAutoscalingV2NamespacedHorizontalPodAutoscaler',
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
      tags: ['autoscaling_v2'],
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
