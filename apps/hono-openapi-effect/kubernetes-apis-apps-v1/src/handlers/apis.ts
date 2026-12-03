import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  IoK8sApiAppsV1ControllerRevisionSchema,
  IoK8sApiAppsV1ControllerRevisionListSchema,
  IoK8sApiAppsV1DaemonSetSchema,
  IoK8sApiAppsV1DaemonSetListSchema,
  IoK8sApiAppsV1DeploymentSchema,
  IoK8sApiAppsV1DeploymentListSchema,
  IoK8sApiAppsV1ReplicaSetSchema,
  IoK8sApiAppsV1ReplicaSetListSchema,
  IoK8sApiAppsV1StatefulSetSchema,
  IoK8sApiAppsV1StatefulSetListSchema,
  IoK8sApiAutoscalingV1ScaleSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1PatchSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

export const apisHandler = new Hono()
  .get(
    '/apis/apps/v1/',
    describeRoute({
      description: 'get available resources',
      operationId: 'getAppsV1APIResources',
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
      tags: ['apps_v1'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/apps/v1/controllerrevisions',
    describeRoute({
      description: 'list or watch objects of kind ControllerRevision',
      operationId: 'listAppsV1ControllerRevisionForAllNamespaces',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionListSchema),
              ),
            },
            'application/cbor-seq': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionListSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionListSchema),
              ),
            },
            'application/json;stream=watch': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionListSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionListSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionListSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionListSchema),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/daemonsets',
    describeRoute({
      description: 'list or watch objects of kind DaemonSet',
      operationId: 'listAppsV1DaemonSetForAllNamespaces',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetListSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetListSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/deployments',
    describeRoute({
      description: 'list or watch objects of kind Deployment',
      operationId: 'listAppsV1DeploymentForAllNamespaces',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentListSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentListSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/controllerrevisions',
    describeRoute({
      description: 'list or watch objects of kind ControllerRevision',
      operationId: 'listAppsV1NamespacedControllerRevision',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionListSchema),
              ),
            },
            'application/cbor-seq': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionListSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionListSchema),
              ),
            },
            'application/json;stream=watch': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionListSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionListSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionListSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionListSchema),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/controllerrevisions',
    describeRoute({
      description: 'create a ControllerRevision',
      operationId: 'createAppsV1NamespacedControllerRevision',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionSchema)),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/controllerrevisions',
    describeRoute({
      description: 'delete collection of ControllerRevision',
      operationId: 'deleteAppsV1CollectionNamespacedControllerRevision',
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
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/controllerrevisions/:name',
    describeRoute({
      description: 'read the specified ControllerRevision',
      operationId: 'readAppsV1NamespacedControllerRevision',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/controllerrevisions/:name',
    describeRoute({
      description: 'replace the specified ControllerRevision',
      operationId: 'replaceAppsV1NamespacedControllerRevision',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/controllerrevisions/:name',
    describeRoute({
      description: 'delete a ControllerRevision',
      operationId: 'deleteAppsV1NamespacedControllerRevision',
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
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/controllerrevisions/:name',
    describeRoute({
      description: 'partially update the specified ControllerRevision',
      operationId: 'patchAppsV1NamespacedControllerRevision',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ControllerRevisionSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/daemonsets',
    describeRoute({
      description: 'list or watch objects of kind DaemonSet',
      operationId: 'listAppsV1NamespacedDaemonSet',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetListSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetListSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/daemonsets',
    describeRoute({
      description: 'create a DaemonSet',
      operationId: 'createAppsV1NamespacedDaemonSet',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/daemonsets',
    describeRoute({
      description: 'delete collection of DaemonSet',
      operationId: 'deleteAppsV1CollectionNamespacedDaemonSet',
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
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/daemonsets/:name',
    describeRoute({
      description: 'read the specified DaemonSet',
      operationId: 'readAppsV1NamespacedDaemonSet',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/daemonsets/:name',
    describeRoute({
      description: 'replace the specified DaemonSet',
      operationId: 'replaceAppsV1NamespacedDaemonSet',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/daemonsets/:name',
    describeRoute({
      description: 'delete a DaemonSet',
      operationId: 'deleteAppsV1NamespacedDaemonSet',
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
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/daemonsets/:name',
    describeRoute({
      description: 'partially update the specified DaemonSet',
      operationId: 'patchAppsV1NamespacedDaemonSet',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/daemonsets/:name/status',
    describeRoute({
      description: 'read status of the specified DaemonSet',
      operationId: 'readAppsV1NamespacedDaemonSetStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/daemonsets/:name/status',
    describeRoute({
      description: 'replace status of the specified DaemonSet',
      operationId: 'replaceAppsV1NamespacedDaemonSetStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/daemonsets/:name/status',
    describeRoute({
      description: 'partially update status of the specified DaemonSet',
      operationId: 'patchAppsV1NamespacedDaemonSetStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DaemonSetSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/deployments',
    describeRoute({
      description: 'list or watch objects of kind Deployment',
      operationId: 'listAppsV1NamespacedDeployment',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentListSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentListSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/deployments',
    describeRoute({
      description: 'create a Deployment',
      operationId: 'createAppsV1NamespacedDeployment',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/deployments',
    describeRoute({
      description: 'delete collection of Deployment',
      operationId: 'deleteAppsV1CollectionNamespacedDeployment',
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
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/deployments/:name',
    describeRoute({
      description: 'read the specified Deployment',
      operationId: 'readAppsV1NamespacedDeployment',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/deployments/:name',
    describeRoute({
      description: 'replace the specified Deployment',
      operationId: 'replaceAppsV1NamespacedDeployment',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/deployments/:name',
    describeRoute({
      description: 'delete a Deployment',
      operationId: 'deleteAppsV1NamespacedDeployment',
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
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/deployments/:name',
    describeRoute({
      description: 'partially update the specified Deployment',
      operationId: 'patchAppsV1NamespacedDeployment',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/deployments/:name/scale',
    describeRoute({
      description: 'read scale of the specified Deployment',
      operationId: 'readAppsV1NamespacedDeploymentScale',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/deployments/:name/scale',
    describeRoute({
      description: 'replace scale of the specified Deployment',
      operationId: 'replaceAppsV1NamespacedDeploymentScale',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/deployments/:name/scale',
    describeRoute({
      description: 'partially update scale of the specified Deployment',
      operationId: 'patchAppsV1NamespacedDeploymentScale',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/deployments/:name/status',
    describeRoute({
      description: 'read status of the specified Deployment',
      operationId: 'readAppsV1NamespacedDeploymentStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/deployments/:name/status',
    describeRoute({
      description: 'replace status of the specified Deployment',
      operationId: 'replaceAppsV1NamespacedDeploymentStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/deployments/:name/status',
    describeRoute({
      description: 'partially update status of the specified Deployment',
      operationId: 'patchAppsV1NamespacedDeploymentStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1DeploymentSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/replicasets',
    describeRoute({
      description: 'list or watch objects of kind ReplicaSet',
      operationId: 'listAppsV1NamespacedReplicaSet',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetListSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetListSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/replicasets',
    describeRoute({
      description: 'create a ReplicaSet',
      operationId: 'createAppsV1NamespacedReplicaSet',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/replicasets',
    describeRoute({
      description: 'delete collection of ReplicaSet',
      operationId: 'deleteAppsV1CollectionNamespacedReplicaSet',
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
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/replicasets/:name',
    describeRoute({
      description: 'read the specified ReplicaSet',
      operationId: 'readAppsV1NamespacedReplicaSet',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/replicasets/:name',
    describeRoute({
      description: 'replace the specified ReplicaSet',
      operationId: 'replaceAppsV1NamespacedReplicaSet',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/replicasets/:name',
    describeRoute({
      description: 'delete a ReplicaSet',
      operationId: 'deleteAppsV1NamespacedReplicaSet',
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
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/replicasets/:name',
    describeRoute({
      description: 'partially update the specified ReplicaSet',
      operationId: 'patchAppsV1NamespacedReplicaSet',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/replicasets/:name/scale',
    describeRoute({
      description: 'read scale of the specified ReplicaSet',
      operationId: 'readAppsV1NamespacedReplicaSetScale',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/replicasets/:name/scale',
    describeRoute({
      description: 'replace scale of the specified ReplicaSet',
      operationId: 'replaceAppsV1NamespacedReplicaSetScale',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/replicasets/:name/scale',
    describeRoute({
      description: 'partially update scale of the specified ReplicaSet',
      operationId: 'patchAppsV1NamespacedReplicaSetScale',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/replicasets/:name/status',
    describeRoute({
      description: 'read status of the specified ReplicaSet',
      operationId: 'readAppsV1NamespacedReplicaSetStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/replicasets/:name/status',
    describeRoute({
      description: 'replace status of the specified ReplicaSet',
      operationId: 'replaceAppsV1NamespacedReplicaSetStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/replicasets/:name/status',
    describeRoute({
      description: 'partially update status of the specified ReplicaSet',
      operationId: 'patchAppsV1NamespacedReplicaSetStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/statefulsets',
    describeRoute({
      description: 'list or watch objects of kind StatefulSet',
      operationId: 'listAppsV1NamespacedStatefulSet',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetListSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetListSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/statefulsets',
    describeRoute({
      description: 'create a StatefulSet',
      operationId: 'createAppsV1NamespacedStatefulSet',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/statefulsets',
    describeRoute({
      description: 'delete collection of StatefulSet',
      operationId: 'deleteAppsV1CollectionNamespacedStatefulSet',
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
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/statefulsets/:name',
    describeRoute({
      description: 'read the specified StatefulSet',
      operationId: 'readAppsV1NamespacedStatefulSet',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/statefulsets/:name',
    describeRoute({
      description: 'replace the specified StatefulSet',
      operationId: 'replaceAppsV1NamespacedStatefulSet',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/statefulsets/:name',
    describeRoute({
      description: 'delete a StatefulSet',
      operationId: 'deleteAppsV1NamespacedStatefulSet',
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
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/statefulsets/:name',
    describeRoute({
      description: 'partially update the specified StatefulSet',
      operationId: 'patchAppsV1NamespacedStatefulSet',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/statefulsets/:name/scale',
    describeRoute({
      description: 'read scale of the specified StatefulSet',
      operationId: 'readAppsV1NamespacedStatefulSetScale',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/statefulsets/:name/scale',
    describeRoute({
      description: 'replace scale of the specified StatefulSet',
      operationId: 'replaceAppsV1NamespacedStatefulSetScale',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/statefulsets/:name/scale',
    describeRoute({
      description: 'partially update scale of the specified StatefulSet',
      operationId: 'patchAppsV1NamespacedStatefulSetScale',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAutoscalingV1ScaleSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/statefulsets/:name/status',
    describeRoute({
      description: 'read status of the specified StatefulSet',
      operationId: 'readAppsV1NamespacedStatefulSetStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/statefulsets/:name/status',
    describeRoute({
      description: 'replace status of the specified StatefulSet',
      operationId: 'replaceAppsV1NamespacedStatefulSetStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/namespaces/:namespace/statefulsets/:name/status',
    describeRoute({
      description: 'partially update status of the specified StatefulSet',
      operationId: 'patchAppsV1NamespacedStatefulSetStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/replicasets',
    describeRoute({
      description: 'list or watch objects of kind ReplicaSet',
      operationId: 'listAppsV1ReplicaSetForAllNamespaces',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetListSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetListSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1ReplicaSetListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/statefulsets',
    describeRoute({
      description: 'list or watch objects of kind StatefulSet',
      operationId: 'listAppsV1StatefulSetForAllNamespaces',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetListSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetListSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiAppsV1StatefulSetListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['apps_v1'],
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
    '/apis/apps/v1/watch/controllerrevisions',
    describeRoute({
      description:
        "watch individual changes to a list of ControllerRevision. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAppsV1ControllerRevisionListForAllNamespaces',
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
      tags: ['apps_v1'],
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
    '/apis/apps/v1/watch/daemonsets',
    describeRoute({
      description:
        "watch individual changes to a list of DaemonSet. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAppsV1DaemonSetListForAllNamespaces',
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
      tags: ['apps_v1'],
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
    '/apis/apps/v1/watch/deployments',
    describeRoute({
      description:
        "watch individual changes to a list of Deployment. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAppsV1DeploymentListForAllNamespaces',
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
      tags: ['apps_v1'],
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
    '/apis/apps/v1/watch/namespaces/:namespace/controllerrevisions',
    describeRoute({
      description:
        "watch individual changes to a list of ControllerRevision. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAppsV1NamespacedControllerRevisionList',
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
      tags: ['apps_v1'],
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
    '/apis/apps/v1/watch/namespaces/:namespace/controllerrevisions/:name',
    describeRoute({
      description:
        "watch changes to an object of kind ControllerRevision. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchAppsV1NamespacedControllerRevision',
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
      tags: ['apps_v1'],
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
    '/apis/apps/v1/watch/namespaces/:namespace/daemonsets',
    describeRoute({
      description:
        "watch individual changes to a list of DaemonSet. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAppsV1NamespacedDaemonSetList',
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
      tags: ['apps_v1'],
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
    '/apis/apps/v1/watch/namespaces/:namespace/daemonsets/:name',
    describeRoute({
      description:
        "watch changes to an object of kind DaemonSet. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchAppsV1NamespacedDaemonSet',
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
      tags: ['apps_v1'],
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
    '/apis/apps/v1/watch/namespaces/:namespace/deployments',
    describeRoute({
      description:
        "watch individual changes to a list of Deployment. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAppsV1NamespacedDeploymentList',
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
      tags: ['apps_v1'],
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
    '/apis/apps/v1/watch/namespaces/:namespace/deployments/:name',
    describeRoute({
      description:
        "watch changes to an object of kind Deployment. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchAppsV1NamespacedDeployment',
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
      tags: ['apps_v1'],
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
    '/apis/apps/v1/watch/namespaces/:namespace/replicasets',
    describeRoute({
      description:
        "watch individual changes to a list of ReplicaSet. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAppsV1NamespacedReplicaSetList',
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
      tags: ['apps_v1'],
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
    '/apis/apps/v1/watch/namespaces/:namespace/replicasets/:name',
    describeRoute({
      description:
        "watch changes to an object of kind ReplicaSet. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchAppsV1NamespacedReplicaSet',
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
      tags: ['apps_v1'],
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
    '/apis/apps/v1/watch/namespaces/:namespace/statefulsets',
    describeRoute({
      description:
        "watch individual changes to a list of StatefulSet. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAppsV1NamespacedStatefulSetList',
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
      tags: ['apps_v1'],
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
    '/apis/apps/v1/watch/namespaces/:namespace/statefulsets/:name',
    describeRoute({
      description:
        "watch changes to an object of kind StatefulSet. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchAppsV1NamespacedStatefulSet',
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
      tags: ['apps_v1'],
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
    '/apis/apps/v1/watch/replicasets',
    describeRoute({
      description:
        "watch individual changes to a list of ReplicaSet. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAppsV1ReplicaSetListForAllNamespaces',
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
      tags: ['apps_v1'],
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
    '/apis/apps/v1/watch/statefulsets',
    describeRoute({
      description:
        "watch individual changes to a list of StatefulSet. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchAppsV1StatefulSetListForAllNamespaces',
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
      tags: ['apps_v1'],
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
