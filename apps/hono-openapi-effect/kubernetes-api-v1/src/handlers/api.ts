import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  IoK8sApiAuthenticationV1TokenRequestSchema,
  IoK8sApiAutoscalingV1ScaleSchema,
  IoK8sApiCoreV1BindingSchema,
  IoK8sApiCoreV1ComponentStatusSchema,
  IoK8sApiCoreV1ComponentStatusListSchema,
  IoK8sApiCoreV1ConfigMapSchema,
  IoK8sApiCoreV1ConfigMapListSchema,
  IoK8sApiCoreV1EndpointsSchema,
  IoK8sApiCoreV1EndpointsListSchema,
  IoK8sApiCoreV1EventSchema,
  IoK8sApiCoreV1EventListSchema,
  IoK8sApiCoreV1LimitRangeSchema,
  IoK8sApiCoreV1LimitRangeListSchema,
  IoK8sApiCoreV1NamespaceSchema,
  IoK8sApiCoreV1NamespaceListSchema,
  IoK8sApiCoreV1NodeSchema,
  IoK8sApiCoreV1NodeListSchema,
  IoK8sApiCoreV1PersistentVolumeSchema,
  IoK8sApiCoreV1PersistentVolumeClaimSchema,
  IoK8sApiCoreV1PersistentVolumeClaimListSchema,
  IoK8sApiCoreV1PersistentVolumeListSchema,
  IoK8sApiCoreV1PodSchema,
  IoK8sApiCoreV1PodListSchema,
  IoK8sApiCoreV1PodTemplateSchema,
  IoK8sApiCoreV1PodTemplateListSchema,
  IoK8sApiCoreV1ReplicationControllerSchema,
  IoK8sApiCoreV1ReplicationControllerListSchema,
  IoK8sApiCoreV1ResourceQuotaSchema,
  IoK8sApiCoreV1ResourceQuotaListSchema,
  IoK8sApiCoreV1SecretSchema,
  IoK8sApiCoreV1SecretListSchema,
  IoK8sApiCoreV1ServiceSchema,
  IoK8sApiCoreV1ServiceAccountSchema,
  IoK8sApiCoreV1ServiceAccountListSchema,
  IoK8sApiCoreV1ServiceListSchema,
  IoK8sApiPolicyV1EvictionSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1PatchSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/',
    describeRoute({
      description: 'get available resources',
      operationId: 'getCoreV1APIResources',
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
      tags: ['core_v1'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/componentstatuses',
    describeRoute({
      description: 'list objects of kind ComponentStatus',
      operationId: 'listCoreV1ComponentStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ComponentStatusListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ComponentStatusListSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ComponentStatusListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ComponentStatusListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ComponentStatusListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ComponentStatusListSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ComponentStatusListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/componentstatuses/:name',
    describeRoute({
      description: 'read the specified ComponentStatus',
      operationId: 'readCoreV1ComponentStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ComponentStatusSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ComponentStatusSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ComponentStatusSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ComponentStatusSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ pretty: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/configmaps',
    describeRoute({
      description: 'list or watch objects of kind ConfigMap',
      operationId: 'listCoreV1ConfigMapForAllNamespaces',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapListSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapListSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/endpoints',
    describeRoute({
      description: 'list or watch objects of kind Endpoints',
      operationId: 'listCoreV1EndpointsForAllNamespaces',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsListSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsListSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/events',
    describeRoute({
      description: 'list or watch objects of kind Event',
      operationId: 'listCoreV1EventForAllNamespaces',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventListSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventListSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/limitranges',
    describeRoute({
      description: 'list or watch objects of kind LimitRange',
      operationId: 'listCoreV1LimitRangeForAllNamespaces',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeListSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeListSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces',
    describeRoute({
      description: 'list or watch objects of kind Namespace',
      operationId: 'listCoreV1Namespace',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceListSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceListSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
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
    '/api/v1/namespaces',
    describeRoute({
      description: 'create a Namespace',
      operationId: 'createCoreV1Namespace',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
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
  .post(
    '/api/v1/namespaces/:namespace/bindings',
    describeRoute({
      description: 'create a Binding',
      operationId: 'createCoreV1NamespacedBinding',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1BindingSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1BindingSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1BindingSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1BindingSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1BindingSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1BindingSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1BindingSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1BindingSchema)),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1BindingSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1BindingSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1BindingSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1BindingSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dryRun: Schema.optionalKey(Schema.String),
          fieldManager: Schema.optionalKey(Schema.String),
          fieldValidation: Schema.optionalKey(Schema.String),
          pretty: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/configmaps',
    describeRoute({
      description: 'list or watch objects of kind ConfigMap',
      operationId: 'listCoreV1NamespacedConfigMap',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapListSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapListSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/configmaps',
    describeRoute({
      description: 'create a ConfigMap',
      operationId: 'createCoreV1NamespacedConfigMap',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapSchema)),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/configmaps',
    describeRoute({
      description: 'delete collection of ConfigMap',
      operationId: 'deleteCoreV1CollectionNamespacedConfigMap',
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
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/configmaps/:name',
    describeRoute({
      description: 'read the specified ConfigMap',
      operationId: 'readCoreV1NamespacedConfigMap',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/configmaps/:name',
    describeRoute({
      description: 'replace the specified ConfigMap',
      operationId: 'replaceCoreV1NamespacedConfigMap',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/configmaps/:name',
    describeRoute({
      description: 'delete a ConfigMap',
      operationId: 'deleteCoreV1NamespacedConfigMap',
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
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/configmaps/:name',
    describeRoute({
      description: 'partially update the specified ConfigMap',
      operationId: 'patchCoreV1NamespacedConfigMap',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ConfigMapSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/endpoints',
    describeRoute({
      description: 'list or watch objects of kind Endpoints',
      operationId: 'listCoreV1NamespacedEndpoints',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsListSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsListSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/endpoints',
    describeRoute({
      description: 'create Endpoints',
      operationId: 'createCoreV1NamespacedEndpoints',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsSchema)),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/endpoints',
    describeRoute({
      description: 'delete collection of Endpoints',
      operationId: 'deleteCoreV1CollectionNamespacedEndpoints',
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
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/endpoints/:name',
    describeRoute({
      description: 'read the specified Endpoints',
      operationId: 'readCoreV1NamespacedEndpoints',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/endpoints/:name',
    describeRoute({
      description: 'replace the specified Endpoints',
      operationId: 'replaceCoreV1NamespacedEndpoints',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/endpoints/:name',
    describeRoute({
      description: 'delete Endpoints',
      operationId: 'deleteCoreV1NamespacedEndpoints',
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
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/endpoints/:name',
    describeRoute({
      description: 'partially update the specified Endpoints',
      operationId: 'patchCoreV1NamespacedEndpoints',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EndpointsSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/events',
    describeRoute({
      description: 'list or watch objects of kind Event',
      operationId: 'listCoreV1NamespacedEvent',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventListSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventListSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/events',
    describeRoute({
      description: 'create an Event',
      operationId: 'createCoreV1NamespacedEvent',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventSchema)),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/events',
    describeRoute({
      description: 'delete collection of Event',
      operationId: 'deleteCoreV1CollectionNamespacedEvent',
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
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/events/:name',
    describeRoute({
      description: 'read the specified Event',
      operationId: 'readCoreV1NamespacedEvent',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/events/:name',
    describeRoute({
      description: 'replace the specified Event',
      operationId: 'replaceCoreV1NamespacedEvent',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/events/:name',
    describeRoute({
      description: 'delete an Event',
      operationId: 'deleteCoreV1NamespacedEvent',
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
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/events/:name',
    describeRoute({
      description: 'partially update the specified Event',
      operationId: 'patchCoreV1NamespacedEvent',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1EventSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/limitranges',
    describeRoute({
      description: 'list or watch objects of kind LimitRange',
      operationId: 'listCoreV1NamespacedLimitRange',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeListSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeListSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/limitranges',
    describeRoute({
      description: 'create a LimitRange',
      operationId: 'createCoreV1NamespacedLimitRange',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeSchema)),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/limitranges',
    describeRoute({
      description: 'delete collection of LimitRange',
      operationId: 'deleteCoreV1CollectionNamespacedLimitRange',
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
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/limitranges/:name',
    describeRoute({
      description: 'read the specified LimitRange',
      operationId: 'readCoreV1NamespacedLimitRange',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/limitranges/:name',
    describeRoute({
      description: 'replace the specified LimitRange',
      operationId: 'replaceCoreV1NamespacedLimitRange',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/limitranges/:name',
    describeRoute({
      description: 'delete a LimitRange',
      operationId: 'deleteCoreV1NamespacedLimitRange',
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
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/limitranges/:name',
    describeRoute({
      description: 'partially update the specified LimitRange',
      operationId: 'patchCoreV1NamespacedLimitRange',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1LimitRangeSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/persistentvolumeclaims',
    describeRoute({
      description: 'list or watch objects of kind PersistentVolumeClaim',
      operationId: 'listCoreV1NamespacedPersistentVolumeClaim',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimListSchema),
              ),
            },
            'application/cbor-seq': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimListSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimListSchema),
              ),
            },
            'application/json;stream=watch': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimListSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimListSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimListSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimListSchema),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/persistentvolumeclaims',
    describeRoute({
      description: 'create a PersistentVolumeClaim',
      operationId: 'createCoreV1NamespacedPersistentVolumeClaim',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/persistentvolumeclaims',
    describeRoute({
      description: 'delete collection of PersistentVolumeClaim',
      operationId: 'deleteCoreV1CollectionNamespacedPersistentVolumeClaim',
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
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/persistentvolumeclaims/:name',
    describeRoute({
      description: 'read the specified PersistentVolumeClaim',
      operationId: 'readCoreV1NamespacedPersistentVolumeClaim',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/persistentvolumeclaims/:name',
    describeRoute({
      description: 'replace the specified PersistentVolumeClaim',
      operationId: 'replaceCoreV1NamespacedPersistentVolumeClaim',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/persistentvolumeclaims/:name',
    describeRoute({
      description: 'delete a PersistentVolumeClaim',
      operationId: 'deleteCoreV1NamespacedPersistentVolumeClaim',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
          },
          description: 'OK',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/persistentvolumeclaims/:name',
    describeRoute({
      description: 'partially update the specified PersistentVolumeClaim',
      operationId: 'patchCoreV1NamespacedPersistentVolumeClaim',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/persistentvolumeclaims/:name/status',
    describeRoute({
      description: 'read status of the specified PersistentVolumeClaim',
      operationId: 'readCoreV1NamespacedPersistentVolumeClaimStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/persistentvolumeclaims/:name/status',
    describeRoute({
      description: 'replace status of the specified PersistentVolumeClaim',
      operationId: 'replaceCoreV1NamespacedPersistentVolumeClaimStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/persistentvolumeclaims/:name/status',
    describeRoute({
      description: 'partially update status of the specified PersistentVolumeClaim',
      operationId: 'patchCoreV1NamespacedPersistentVolumeClaimStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimSchema),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/pods',
    describeRoute({
      description: 'list or watch objects of kind Pod',
      operationId: 'listCoreV1NamespacedPod',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodListSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodListSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/pods',
    describeRoute({
      description: 'create a Pod',
      operationId: 'createCoreV1NamespacedPod',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/pods',
    describeRoute({
      description: 'delete collection of Pod',
      operationId: 'deleteCoreV1CollectionNamespacedPod',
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
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/pods/:name',
    describeRoute({
      description: 'read the specified Pod',
      operationId: 'readCoreV1NamespacedPod',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/pods/:name',
    describeRoute({
      description: 'replace the specified Pod',
      operationId: 'replaceCoreV1NamespacedPod',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/pods/:name',
    describeRoute({
      description: 'delete a Pod',
      operationId: 'deleteCoreV1NamespacedPod',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
          },
          description: 'OK',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/pods/:name',
    describeRoute({
      description: 'partially update the specified Pod',
      operationId: 'patchCoreV1NamespacedPod',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/pods/:name/attach',
    describeRoute({
      description: 'connect GET requests to attach of Pod',
      operationId: 'connectCoreV1GetNamespacedPodAttach',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, namespace: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          container: Schema.optionalKey(Schema.String),
          stderr: Schema.optionalKey(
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
          stdin: Schema.optionalKey(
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
          stdout: Schema.optionalKey(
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
          tty: Schema.optionalKey(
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
    '/api/v1/namespaces/:namespace/pods/:name/attach',
    describeRoute({
      description: 'connect POST requests to attach of Pod',
      operationId: 'connectCoreV1PostNamespacedPodAttach',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, namespace: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          container: Schema.optionalKey(Schema.String),
          stderr: Schema.optionalKey(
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
          stdin: Schema.optionalKey(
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
          stdout: Schema.optionalKey(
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
          tty: Schema.optionalKey(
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
    '/api/v1/namespaces/:namespace/pods/:name/binding',
    describeRoute({
      description: 'create binding of a Pod',
      operationId: 'createCoreV1NamespacedPodBinding',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1BindingSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1BindingSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1BindingSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1BindingSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1BindingSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1BindingSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1BindingSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1BindingSchema)),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1BindingSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1BindingSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1BindingSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1BindingSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, namespace: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dryRun: Schema.optionalKey(Schema.String),
          fieldManager: Schema.optionalKey(Schema.String),
          fieldValidation: Schema.optionalKey(Schema.String),
          pretty: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/pods/:name/dynamic',
    describeRoute({
      description: 'read dynamic of the specified Pod',
      operationId: 'readCoreV1NamespacedPodDynamic',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/pods/:name/dynamic',
    describeRoute({
      description: 'replace dynamic of the specified Pod',
      operationId: 'replaceCoreV1NamespacedPodDynamic',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/pods/:name/dynamic',
    describeRoute({
      description: 'partially update dynamic of the specified Pod',
      operationId: 'patchCoreV1NamespacedPodDynamic',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/pods/:name/ephemeralcontainers',
    describeRoute({
      description: 'read ephemeralcontainers of the specified Pod',
      operationId: 'readCoreV1NamespacedPodEphemeralcontainers',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/pods/:name/ephemeralcontainers',
    describeRoute({
      description: 'replace ephemeralcontainers of the specified Pod',
      operationId: 'replaceCoreV1NamespacedPodEphemeralcontainers',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/pods/:name/ephemeralcontainers',
    describeRoute({
      description: 'partially update ephemeralcontainers of the specified Pod',
      operationId: 'patchCoreV1NamespacedPodEphemeralcontainers',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
  .post(
    '/api/v1/namespaces/:namespace/pods/:name/eviction',
    describeRoute({
      description: 'create eviction of a Pod',
      operationId: 'createCoreV1NamespacedPodEviction',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiPolicyV1EvictionSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiPolicyV1EvictionSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiPolicyV1EvictionSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiPolicyV1EvictionSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiPolicyV1EvictionSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiPolicyV1EvictionSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiPolicyV1EvictionSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiPolicyV1EvictionSchema)),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiPolicyV1EvictionSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiPolicyV1EvictionSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiPolicyV1EvictionSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiPolicyV1EvictionSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, namespace: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dryRun: Schema.optionalKey(Schema.String),
          fieldManager: Schema.optionalKey(Schema.String),
          fieldValidation: Schema.optionalKey(Schema.String),
          pretty: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/pods/:name/exec',
    describeRoute({
      description: 'connect GET requests to exec of Pod',
      operationId: 'connectCoreV1GetNamespacedPodExec',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, namespace: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          command: Schema.optionalKey(Schema.String),
          container: Schema.optionalKey(Schema.String),
          stderr: Schema.optionalKey(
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
          stdin: Schema.optionalKey(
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
          stdout: Schema.optionalKey(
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
          tty: Schema.optionalKey(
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
    '/api/v1/namespaces/:namespace/pods/:name/exec',
    describeRoute({
      description: 'connect POST requests to exec of Pod',
      operationId: 'connectCoreV1PostNamespacedPodExec',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, namespace: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          command: Schema.optionalKey(Schema.String),
          container: Schema.optionalKey(Schema.String),
          stderr: Schema.optionalKey(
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
          stdin: Schema.optionalKey(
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
          stdout: Schema.optionalKey(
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
          tty: Schema.optionalKey(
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
    '/api/v1/namespaces/:namespace/pods/:name/log',
    describeRoute({
      description: 'read log of the specified Pod',
      operationId: 'readCoreV1NamespacedPodLog',
      responses: {
        '200': {
          content: {
            'application/cbor': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
            'application/yaml': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, namespace: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          container: Schema.optionalKey(Schema.String),
          follow: Schema.optionalKey(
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
          insecureSkipTLSVerifyBackend: Schema.optionalKey(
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
          limitBytes: Schema.optionalKey(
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
          previous: Schema.optionalKey(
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
          sinceSeconds: Schema.optionalKey(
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
          stream: Schema.optionalKey(Schema.String),
          tailLines: Schema.optionalKey(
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
          timestamps: Schema.optionalKey(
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
    '/api/v1/namespaces/:namespace/pods/:name/portforward',
    describeRoute({
      description: 'connect GET requests to portforward of Pod',
      operationId: 'connectCoreV1GetNamespacedPodPortforward',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, namespace: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ports: Schema.optionalKey(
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
  .post(
    '/api/v1/namespaces/:namespace/pods/:name/portforward',
    describeRoute({
      description: 'connect POST requests to portforward of Pod',
      operationId: 'connectCoreV1PostNamespacedPodPortforward',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, namespace: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ports: Schema.optionalKey(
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
    '/api/v1/namespaces/:namespace/pods/:name/proxy',
    describeRoute({
      description: 'connect GET requests to proxy of Pod',
      operationId: 'connectCoreV1GetNamespacedPodProxy',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, namespace: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/namespaces/:namespace/pods/:name/proxy',
    describeRoute({
      description: 'connect PUT requests to proxy of Pod',
      operationId: 'connectCoreV1PutNamespacedPodProxy',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, namespace: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/pods/:name/proxy',
    describeRoute({
      description: 'connect POST requests to proxy of Pod',
      operationId: 'connectCoreV1PostNamespacedPodProxy',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, namespace: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/namespaces/:namespace/pods/:name/proxy',
    describeRoute({
      description: 'connect DELETE requests to proxy of Pod',
      operationId: 'connectCoreV1DeleteNamespacedPodProxy',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, namespace: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/api/v1/namespaces/:namespace/pods/:name/proxy',
    describeRoute({
      description: 'connect OPTIONS requests to proxy of Pod',
      operationId: 'connectCoreV1OptionsNamespacedPodProxy',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, namespace: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/api/v1/namespaces/:namespace/pods/:name/proxy',
    describeRoute({
      description: 'connect HEAD requests to proxy of Pod',
      operationId: 'connectCoreV1HeadNamespacedPodProxy',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, namespace: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/namespaces/:namespace/pods/:name/proxy',
    describeRoute({
      description: 'connect PATCH requests to proxy of Pod',
      operationId: 'connectCoreV1PatchNamespacedPodProxy',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, namespace: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/pods/:name/proxy/:path',
    describeRoute({
      description: 'connect GET requests to proxy of Pod',
      operationId: 'connectCoreV1GetNamespacedPodProxyWithPath',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, namespace: Schema.String, path: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/namespaces/:namespace/pods/:name/proxy/:path',
    describeRoute({
      description: 'connect PUT requests to proxy of Pod',
      operationId: 'connectCoreV1PutNamespacedPodProxyWithPath',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, namespace: Schema.String, path: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/pods/:name/proxy/:path',
    describeRoute({
      description: 'connect POST requests to proxy of Pod',
      operationId: 'connectCoreV1PostNamespacedPodProxyWithPath',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, namespace: Schema.String, path: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/namespaces/:namespace/pods/:name/proxy/:path',
    describeRoute({
      description: 'connect DELETE requests to proxy of Pod',
      operationId: 'connectCoreV1DeleteNamespacedPodProxyWithPath',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, namespace: Schema.String, path: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/api/v1/namespaces/:namespace/pods/:name/proxy/:path',
    describeRoute({
      description: 'connect OPTIONS requests to proxy of Pod',
      operationId: 'connectCoreV1OptionsNamespacedPodProxyWithPath',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, namespace: Schema.String, path: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/api/v1/namespaces/:namespace/pods/:name/proxy/:path',
    describeRoute({
      description: 'connect HEAD requests to proxy of Pod',
      operationId: 'connectCoreV1HeadNamespacedPodProxyWithPath',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, namespace: Schema.String, path: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/namespaces/:namespace/pods/:name/proxy/:path',
    describeRoute({
      description: 'connect PATCH requests to proxy of Pod',
      operationId: 'connectCoreV1PatchNamespacedPodProxyWithPath',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, namespace: Schema.String, path: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/pods/:name/resize',
    describeRoute({
      description: 'read resize of the specified Pod',
      operationId: 'readCoreV1NamespacedPodResize',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/pods/:name/resize',
    describeRoute({
      description: 'replace resize of the specified Pod',
      operationId: 'replaceCoreV1NamespacedPodResize',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/pods/:name/resize',
    describeRoute({
      description: 'partially update resize of the specified Pod',
      operationId: 'patchCoreV1NamespacedPodResize',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/pods/:name/status',
    describeRoute({
      description: 'read status of the specified Pod',
      operationId: 'readCoreV1NamespacedPodStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/pods/:name/status',
    describeRoute({
      description: 'replace status of the specified Pod',
      operationId: 'replaceCoreV1NamespacedPodStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/pods/:name/status',
    describeRoute({
      description: 'partially update status of the specified Pod',
      operationId: 'patchCoreV1NamespacedPodStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/podtemplates',
    describeRoute({
      description: 'list or watch objects of kind PodTemplate',
      operationId: 'listCoreV1NamespacedPodTemplate',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateListSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateListSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/podtemplates',
    describeRoute({
      description: 'create a PodTemplate',
      operationId: 'createCoreV1NamespacedPodTemplate',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/podtemplates',
    describeRoute({
      description: 'delete collection of PodTemplate',
      operationId: 'deleteCoreV1CollectionNamespacedPodTemplate',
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
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/podtemplates/:name',
    describeRoute({
      description: 'read the specified PodTemplate',
      operationId: 'readCoreV1NamespacedPodTemplate',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/podtemplates/:name',
    describeRoute({
      description: 'replace the specified PodTemplate',
      operationId: 'replaceCoreV1NamespacedPodTemplate',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/podtemplates/:name',
    describeRoute({
      description: 'delete a PodTemplate',
      operationId: 'deleteCoreV1NamespacedPodTemplate',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
          },
          description: 'OK',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/podtemplates/:name',
    describeRoute({
      description: 'partially update the specified PodTemplate',
      operationId: 'patchCoreV1NamespacedPodTemplate',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/replicationcontrollers',
    describeRoute({
      description: 'list or watch objects of kind ReplicationController',
      operationId: 'listCoreV1NamespacedReplicationController',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerListSchema),
              ),
            },
            'application/cbor-seq': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerListSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerListSchema),
              ),
            },
            'application/json;stream=watch': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerListSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerListSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerListSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerListSchema),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/replicationcontrollers',
    describeRoute({
      description: 'create a ReplicationController',
      operationId: 'createCoreV1NamespacedReplicationController',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/replicationcontrollers',
    describeRoute({
      description: 'delete collection of ReplicationController',
      operationId: 'deleteCoreV1CollectionNamespacedReplicationController',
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
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/replicationcontrollers/:name',
    describeRoute({
      description: 'read the specified ReplicationController',
      operationId: 'readCoreV1NamespacedReplicationController',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/replicationcontrollers/:name',
    describeRoute({
      description: 'replace the specified ReplicationController',
      operationId: 'replaceCoreV1NamespacedReplicationController',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/replicationcontrollers/:name',
    describeRoute({
      description: 'delete a ReplicationController',
      operationId: 'deleteCoreV1NamespacedReplicationController',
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
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/replicationcontrollers/:name',
    describeRoute({
      description: 'partially update the specified ReplicationController',
      operationId: 'patchCoreV1NamespacedReplicationController',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/replicationcontrollers/:name/scale',
    describeRoute({
      description: 'read scale of the specified ReplicationController',
      operationId: 'readCoreV1NamespacedReplicationControllerScale',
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
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/replicationcontrollers/:name/scale',
    describeRoute({
      description: 'replace scale of the specified ReplicationController',
      operationId: 'replaceCoreV1NamespacedReplicationControllerScale',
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
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/replicationcontrollers/:name/scale',
    describeRoute({
      description: 'partially update scale of the specified ReplicationController',
      operationId: 'patchCoreV1NamespacedReplicationControllerScale',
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
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/replicationcontrollers/:name/status',
    describeRoute({
      description: 'read status of the specified ReplicationController',
      operationId: 'readCoreV1NamespacedReplicationControllerStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/replicationcontrollers/:name/status',
    describeRoute({
      description: 'replace status of the specified ReplicationController',
      operationId: 'replaceCoreV1NamespacedReplicationControllerStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/replicationcontrollers/:name/status',
    describeRoute({
      description: 'partially update status of the specified ReplicationController',
      operationId: 'patchCoreV1NamespacedReplicationControllerStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerSchema),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/resourcequotas',
    describeRoute({
      description: 'list or watch objects of kind ResourceQuota',
      operationId: 'listCoreV1NamespacedResourceQuota',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaListSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaListSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/resourcequotas',
    describeRoute({
      description: 'create a ResourceQuota',
      operationId: 'createCoreV1NamespacedResourceQuota',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/resourcequotas',
    describeRoute({
      description: 'delete collection of ResourceQuota',
      operationId: 'deleteCoreV1CollectionNamespacedResourceQuota',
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
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/resourcequotas/:name',
    describeRoute({
      description: 'read the specified ResourceQuota',
      operationId: 'readCoreV1NamespacedResourceQuota',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/resourcequotas/:name',
    describeRoute({
      description: 'replace the specified ResourceQuota',
      operationId: 'replaceCoreV1NamespacedResourceQuota',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/resourcequotas/:name',
    describeRoute({
      description: 'delete a ResourceQuota',
      operationId: 'deleteCoreV1NamespacedResourceQuota',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
          },
          description: 'OK',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/resourcequotas/:name',
    describeRoute({
      description: 'partially update the specified ResourceQuota',
      operationId: 'patchCoreV1NamespacedResourceQuota',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/resourcequotas/:name/status',
    describeRoute({
      description: 'read status of the specified ResourceQuota',
      operationId: 'readCoreV1NamespacedResourceQuotaStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/resourcequotas/:name/status',
    describeRoute({
      description: 'replace status of the specified ResourceQuota',
      operationId: 'replaceCoreV1NamespacedResourceQuotaStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/resourcequotas/:name/status',
    describeRoute({
      description: 'partially update status of the specified ResourceQuota',
      operationId: 'patchCoreV1NamespacedResourceQuotaStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/secrets',
    describeRoute({
      description: 'list or watch objects of kind Secret',
      operationId: 'listCoreV1NamespacedSecret',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretListSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretListSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/secrets',
    describeRoute({
      description: 'create a Secret',
      operationId: 'createCoreV1NamespacedSecret',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretSchema)),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/secrets',
    describeRoute({
      description: 'delete collection of Secret',
      operationId: 'deleteCoreV1CollectionNamespacedSecret',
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
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/secrets/:name',
    describeRoute({
      description: 'read the specified Secret',
      operationId: 'readCoreV1NamespacedSecret',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/secrets/:name',
    describeRoute({
      description: 'replace the specified Secret',
      operationId: 'replaceCoreV1NamespacedSecret',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/secrets/:name',
    describeRoute({
      description: 'delete a Secret',
      operationId: 'deleteCoreV1NamespacedSecret',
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
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/secrets/:name',
    describeRoute({
      description: 'partially update the specified Secret',
      operationId: 'patchCoreV1NamespacedSecret',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/serviceaccounts',
    describeRoute({
      description: 'list or watch objects of kind ServiceAccount',
      operationId: 'listCoreV1NamespacedServiceAccount',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountListSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountListSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/serviceaccounts',
    describeRoute({
      description: 'create a ServiceAccount',
      operationId: 'createCoreV1NamespacedServiceAccount',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/serviceaccounts',
    describeRoute({
      description: 'delete collection of ServiceAccount',
      operationId: 'deleteCoreV1CollectionNamespacedServiceAccount',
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
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/serviceaccounts/:name',
    describeRoute({
      description: 'read the specified ServiceAccount',
      operationId: 'readCoreV1NamespacedServiceAccount',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/serviceaccounts/:name',
    describeRoute({
      description: 'replace the specified ServiceAccount',
      operationId: 'replaceCoreV1NamespacedServiceAccount',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/serviceaccounts/:name',
    describeRoute({
      description: 'delete a ServiceAccount',
      operationId: 'deleteCoreV1NamespacedServiceAccount',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
          },
          description: 'OK',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/serviceaccounts/:name',
    describeRoute({
      description: 'partially update the specified ServiceAccount',
      operationId: 'patchCoreV1NamespacedServiceAccount',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
  .post(
    '/api/v1/namespaces/:namespace/serviceaccounts/:name/token',
    describeRoute({
      description: 'create token of a ServiceAccount',
      operationId: 'createCoreV1NamespacedServiceAccountToken',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1TokenRequestSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1TokenRequestSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1TokenRequestSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1TokenRequestSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1TokenRequestSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1TokenRequestSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1TokenRequestSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1TokenRequestSchema),
              ),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1TokenRequestSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1TokenRequestSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1TokenRequestSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiAuthenticationV1TokenRequestSchema),
              ),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, namespace: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dryRun: Schema.optionalKey(Schema.String),
          fieldManager: Schema.optionalKey(Schema.String),
          fieldValidation: Schema.optionalKey(Schema.String),
          pretty: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/services',
    describeRoute({
      description: 'list or watch objects of kind Service',
      operationId: 'listCoreV1NamespacedService',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceListSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceListSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/services',
    describeRoute({
      description: 'create a Service',
      operationId: 'createCoreV1NamespacedService',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/services',
    describeRoute({
      description: 'delete collection of Service',
      operationId: 'deleteCoreV1CollectionNamespacedService',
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
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/services/:name',
    describeRoute({
      description: 'read the specified Service',
      operationId: 'readCoreV1NamespacedService',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/services/:name',
    describeRoute({
      description: 'replace the specified Service',
      operationId: 'replaceCoreV1NamespacedService',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/services/:name',
    describeRoute({
      description: 'delete a Service',
      operationId: 'deleteCoreV1NamespacedService',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
          },
          description: 'OK',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/services/:name',
    describeRoute({
      description: 'partially update the specified Service',
      operationId: 'patchCoreV1NamespacedService',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/services/:name/proxy',
    describeRoute({
      description: 'connect GET requests to proxy of Service',
      operationId: 'connectCoreV1GetNamespacedServiceProxy',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, namespace: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/namespaces/:namespace/services/:name/proxy',
    describeRoute({
      description: 'connect PUT requests to proxy of Service',
      operationId: 'connectCoreV1PutNamespacedServiceProxy',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, namespace: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/services/:name/proxy',
    describeRoute({
      description: 'connect POST requests to proxy of Service',
      operationId: 'connectCoreV1PostNamespacedServiceProxy',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, namespace: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/namespaces/:namespace/services/:name/proxy',
    describeRoute({
      description: 'connect DELETE requests to proxy of Service',
      operationId: 'connectCoreV1DeleteNamespacedServiceProxy',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, namespace: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/api/v1/namespaces/:namespace/services/:name/proxy',
    describeRoute({
      description: 'connect OPTIONS requests to proxy of Service',
      operationId: 'connectCoreV1OptionsNamespacedServiceProxy',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, namespace: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/api/v1/namespaces/:namespace/services/:name/proxy',
    describeRoute({
      description: 'connect HEAD requests to proxy of Service',
      operationId: 'connectCoreV1HeadNamespacedServiceProxy',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, namespace: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/namespaces/:namespace/services/:name/proxy',
    describeRoute({
      description: 'connect PATCH requests to proxy of Service',
      operationId: 'connectCoreV1PatchNamespacedServiceProxy',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, namespace: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/services/:name/proxy/:path',
    describeRoute({
      description: 'connect GET requests to proxy of Service',
      operationId: 'connectCoreV1GetNamespacedServiceProxyWithPath',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, namespace: Schema.String, path: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/namespaces/:namespace/services/:name/proxy/:path',
    describeRoute({
      description: 'connect PUT requests to proxy of Service',
      operationId: 'connectCoreV1PutNamespacedServiceProxyWithPath',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, namespace: Schema.String, path: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/namespaces/:namespace/services/:name/proxy/:path',
    describeRoute({
      description: 'connect POST requests to proxy of Service',
      operationId: 'connectCoreV1PostNamespacedServiceProxyWithPath',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, namespace: Schema.String, path: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/namespaces/:namespace/services/:name/proxy/:path',
    describeRoute({
      description: 'connect DELETE requests to proxy of Service',
      operationId: 'connectCoreV1DeleteNamespacedServiceProxyWithPath',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, namespace: Schema.String, path: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/api/v1/namespaces/:namespace/services/:name/proxy/:path',
    describeRoute({
      description: 'connect OPTIONS requests to proxy of Service',
      operationId: 'connectCoreV1OptionsNamespacedServiceProxyWithPath',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, namespace: Schema.String, path: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/api/v1/namespaces/:namespace/services/:name/proxy/:path',
    describeRoute({
      description: 'connect HEAD requests to proxy of Service',
      operationId: 'connectCoreV1HeadNamespacedServiceProxyWithPath',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, namespace: Schema.String, path: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/namespaces/:namespace/services/:name/proxy/:path',
    describeRoute({
      description: 'connect PATCH requests to proxy of Service',
      operationId: 'connectCoreV1PatchNamespacedServiceProxyWithPath',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, namespace: Schema.String, path: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:namespace/services/:name/status',
    describeRoute({
      description: 'read status of the specified Service',
      operationId: 'readCoreV1NamespacedServiceStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/services/:name/status',
    describeRoute({
      description: 'replace status of the specified Service',
      operationId: 'replaceCoreV1NamespacedServiceStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:namespace/services/:name/status',
    describeRoute({
      description: 'partially update status of the specified Service',
      operationId: 'patchCoreV1NamespacedServiceStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/namespaces/:name',
    describeRoute({
      description: 'read the specified Namespace',
      operationId: 'readCoreV1Namespace',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ pretty: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/namespaces/:name',
    describeRoute({
      description: 'replace the specified Namespace',
      operationId: 'replaceCoreV1Namespace',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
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
    '/api/v1/namespaces/:name',
    describeRoute({
      description: 'delete a Namespace',
      operationId: 'deleteCoreV1Namespace',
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
      tags: ['core_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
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
    '/api/v1/namespaces/:name',
    describeRoute({
      description: 'partially update the specified Namespace',
      operationId: 'patchCoreV1Namespace',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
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
  .put(
    '/api/v1/namespaces/:name/finalize',
    describeRoute({
      description: 'replace finalize of the specified Namespace',
      operationId: 'replaceCoreV1NamespaceFinalize',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dryRun: Schema.optionalKey(Schema.String),
          fieldManager: Schema.optionalKey(Schema.String),
          fieldValidation: Schema.optionalKey(Schema.String),
          pretty: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/namespaces/:name/status',
    describeRoute({
      description: 'read status of the specified Namespace',
      operationId: 'readCoreV1NamespaceStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ pretty: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/namespaces/:name/status',
    describeRoute({
      description: 'replace status of the specified Namespace',
      operationId: 'replaceCoreV1NamespaceStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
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
    '/api/v1/namespaces/:name/status',
    describeRoute({
      description: 'partially update status of the specified Namespace',
      operationId: 'patchCoreV1NamespaceStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NamespaceSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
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
    '/api/v1/nodes',
    describeRoute({
      description: 'list or watch objects of kind Node',
      operationId: 'listCoreV1Node',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeListSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeListSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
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
    '/api/v1/nodes',
    describeRoute({
      description: 'create a Node',
      operationId: 'createCoreV1Node',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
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
    '/api/v1/nodes',
    describeRoute({
      description: 'delete collection of Node',
      operationId: 'deleteCoreV1CollectionNode',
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
      tags: ['core_v1'],
    }),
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
    '/api/v1/nodes/:name',
    describeRoute({
      description: 'read the specified Node',
      operationId: 'readCoreV1Node',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ pretty: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/nodes/:name',
    describeRoute({
      description: 'replace the specified Node',
      operationId: 'replaceCoreV1Node',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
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
    '/api/v1/nodes/:name',
    describeRoute({
      description: 'delete a Node',
      operationId: 'deleteCoreV1Node',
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
      tags: ['core_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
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
    '/api/v1/nodes/:name',
    describeRoute({
      description: 'partially update the specified Node',
      operationId: 'patchCoreV1Node',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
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
    '/api/v1/nodes/:name/proxy',
    describeRoute({
      description: 'connect GET requests to proxy of Node',
      operationId: 'connectCoreV1GetNodeProxy',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/nodes/:name/proxy',
    describeRoute({
      description: 'connect PUT requests to proxy of Node',
      operationId: 'connectCoreV1PutNodeProxy',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/nodes/:name/proxy',
    describeRoute({
      description: 'connect POST requests to proxy of Node',
      operationId: 'connectCoreV1PostNodeProxy',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/nodes/:name/proxy',
    describeRoute({
      description: 'connect DELETE requests to proxy of Node',
      operationId: 'connectCoreV1DeleteNodeProxy',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/api/v1/nodes/:name/proxy',
    describeRoute({
      description: 'connect OPTIONS requests to proxy of Node',
      operationId: 'connectCoreV1OptionsNodeProxy',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/api/v1/nodes/:name/proxy',
    describeRoute({
      description: 'connect HEAD requests to proxy of Node',
      operationId: 'connectCoreV1HeadNodeProxy',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/nodes/:name/proxy',
    describeRoute({
      description: 'connect PATCH requests to proxy of Node',
      operationId: 'connectCoreV1PatchNodeProxy',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/nodes/:name/proxy/:path',
    describeRoute({
      description: 'connect GET requests to proxy of Node',
      operationId: 'connectCoreV1GetNodeProxyWithPath',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, path: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/nodes/:name/proxy/:path',
    describeRoute({
      description: 'connect PUT requests to proxy of Node',
      operationId: 'connectCoreV1PutNodeProxyWithPath',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, path: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/nodes/:name/proxy/:path',
    describeRoute({
      description: 'connect POST requests to proxy of Node',
      operationId: 'connectCoreV1PostNodeProxyWithPath',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, path: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/nodes/:name/proxy/:path',
    describeRoute({
      description: 'connect DELETE requests to proxy of Node',
      operationId: 'connectCoreV1DeleteNodeProxyWithPath',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, path: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/api/v1/nodes/:name/proxy/:path',
    describeRoute({
      description: 'connect OPTIONS requests to proxy of Node',
      operationId: 'connectCoreV1OptionsNodeProxyWithPath',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, path: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/api/v1/nodes/:name/proxy/:path',
    describeRoute({
      description: 'connect HEAD requests to proxy of Node',
      operationId: 'connectCoreV1HeadNodeProxyWithPath',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, path: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/nodes/:name/proxy/:path',
    describeRoute({
      description: 'connect PATCH requests to proxy of Node',
      operationId: 'connectCoreV1PatchNodeProxyWithPath',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, path: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/nodes/:name/status',
    describeRoute({
      description: 'read status of the specified Node',
      operationId: 'readCoreV1NodeStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ pretty: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/nodes/:name/status',
    describeRoute({
      description: 'replace status of the specified Node',
      operationId: 'replaceCoreV1NodeStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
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
    '/api/v1/nodes/:name/status',
    describeRoute({
      description: 'partially update status of the specified Node',
      operationId: 'patchCoreV1NodeStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1NodeSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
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
    '/api/v1/persistentvolumeclaims',
    describeRoute({
      description: 'list or watch objects of kind PersistentVolumeClaim',
      operationId: 'listCoreV1PersistentVolumeClaimForAllNamespaces',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimListSchema),
              ),
            },
            'application/cbor-seq': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimListSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimListSchema),
              ),
            },
            'application/json;stream=watch': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimListSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimListSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimListSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeClaimListSchema),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/persistentvolumes',
    describeRoute({
      description: 'list or watch objects of kind PersistentVolume',
      operationId: 'listCoreV1PersistentVolume',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeListSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeListSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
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
    '/api/v1/persistentvolumes',
    describeRoute({
      description: 'create a PersistentVolume',
      operationId: 'createCoreV1PersistentVolume',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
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
    '/api/v1/persistentvolumes',
    describeRoute({
      description: 'delete collection of PersistentVolume',
      operationId: 'deleteCoreV1CollectionPersistentVolume',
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
      tags: ['core_v1'],
    }),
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
    '/api/v1/persistentvolumes/:name',
    describeRoute({
      description: 'read the specified PersistentVolume',
      operationId: 'readCoreV1PersistentVolume',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ pretty: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/persistentvolumes/:name',
    describeRoute({
      description: 'replace the specified PersistentVolume',
      operationId: 'replaceCoreV1PersistentVolume',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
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
    '/api/v1/persistentvolumes/:name',
    describeRoute({
      description: 'delete a PersistentVolume',
      operationId: 'deleteCoreV1PersistentVolume',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
          },
          description: 'OK',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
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
    '/api/v1/persistentvolumes/:name',
    describeRoute({
      description: 'partially update the specified PersistentVolume',
      operationId: 'patchCoreV1PersistentVolume',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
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
    '/api/v1/persistentvolumes/:name/status',
    describeRoute({
      description: 'read status of the specified PersistentVolume',
      operationId: 'readCoreV1PersistentVolumeStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ pretty: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/persistentvolumes/:name/status',
    describeRoute({
      description: 'replace status of the specified PersistentVolume',
      operationId: 'replaceCoreV1PersistentVolumeStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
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
    '/api/v1/persistentvolumes/:name/status',
    describeRoute({
      description: 'partially update status of the specified PersistentVolume',
      operationId: 'patchCoreV1PersistentVolumeStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PersistentVolumeSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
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
    '/api/v1/pods',
    describeRoute({
      description: 'list or watch objects of kind Pod',
      operationId: 'listCoreV1PodForAllNamespaces',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodListSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodListSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/podtemplates',
    describeRoute({
      description: 'list or watch objects of kind PodTemplate',
      operationId: 'listCoreV1PodTemplateForAllNamespaces',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateListSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateListSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1PodTemplateListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/replicationcontrollers',
    describeRoute({
      description: 'list or watch objects of kind ReplicationController',
      operationId: 'listCoreV1ReplicationControllerForAllNamespaces',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerListSchema),
              ),
            },
            'application/cbor-seq': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerListSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerListSchema),
              ),
            },
            'application/json;stream=watch': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerListSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerListSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerListSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                Schema.toStandardSchemaV1(IoK8sApiCoreV1ReplicationControllerListSchema),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/resourcequotas',
    describeRoute({
      description: 'list or watch objects of kind ResourceQuota',
      operationId: 'listCoreV1ResourceQuotaForAllNamespaces',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaListSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaListSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ResourceQuotaListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/secrets',
    describeRoute({
      description: 'list or watch objects of kind Secret',
      operationId: 'listCoreV1SecretForAllNamespaces',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretListSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretListSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1SecretListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/serviceaccounts',
    describeRoute({
      description: 'list or watch objects of kind ServiceAccount',
      operationId: 'listCoreV1ServiceAccountForAllNamespaces',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountListSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountListSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceAccountListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/services',
    describeRoute({
      description: 'list or watch objects of kind Service',
      operationId: 'listCoreV1ServiceForAllNamespaces',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceListSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceListSchema)),
            },
            'application/yaml': {
              schema: resolver(Schema.toStandardSchemaV1(IoK8sApiCoreV1ServiceListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['core_v1'],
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
    '/api/v1/watch/configmaps',
    describeRoute({
      description:
        "watch individual changes to a list of ConfigMap. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1ConfigMapListForAllNamespaces',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/endpoints',
    describeRoute({
      description:
        "watch individual changes to a list of Endpoints. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1EndpointsListForAllNamespaces',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/events',
    describeRoute({
      description:
        "watch individual changes to a list of Event. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1EventListForAllNamespaces',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/limitranges',
    describeRoute({
      description:
        "watch individual changes to a list of LimitRange. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1LimitRangeListForAllNamespaces',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/namespaces',
    describeRoute({
      description:
        "watch individual changes to a list of Namespace. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1NamespaceList',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/namespaces/:namespace/configmaps',
    describeRoute({
      description:
        "watch individual changes to a list of ConfigMap. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1NamespacedConfigMapList',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/namespaces/:namespace/configmaps/:name',
    describeRoute({
      description:
        "watch changes to an object of kind ConfigMap. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchCoreV1NamespacedConfigMap',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/namespaces/:namespace/endpoints',
    describeRoute({
      description:
        "watch individual changes to a list of Endpoints. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1NamespacedEndpointsList',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/namespaces/:namespace/endpoints/:name',
    describeRoute({
      description:
        "watch changes to an object of kind Endpoints. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchCoreV1NamespacedEndpoints',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/namespaces/:namespace/events',
    describeRoute({
      description:
        "watch individual changes to a list of Event. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1NamespacedEventList',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/namespaces/:namespace/events/:name',
    describeRoute({
      description:
        "watch changes to an object of kind Event. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchCoreV1NamespacedEvent',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/namespaces/:namespace/limitranges',
    describeRoute({
      description:
        "watch individual changes to a list of LimitRange. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1NamespacedLimitRangeList',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/namespaces/:namespace/limitranges/:name',
    describeRoute({
      description:
        "watch changes to an object of kind LimitRange. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchCoreV1NamespacedLimitRange',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/namespaces/:namespace/persistentvolumeclaims',
    describeRoute({
      description:
        "watch individual changes to a list of PersistentVolumeClaim. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1NamespacedPersistentVolumeClaimList',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/namespaces/:namespace/persistentvolumeclaims/:name',
    describeRoute({
      description:
        "watch changes to an object of kind PersistentVolumeClaim. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchCoreV1NamespacedPersistentVolumeClaim',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/namespaces/:namespace/pods',
    describeRoute({
      description:
        "watch individual changes to a list of Pod. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1NamespacedPodList',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/namespaces/:namespace/pods/:name',
    describeRoute({
      description:
        "watch changes to an object of kind Pod. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchCoreV1NamespacedPod',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/namespaces/:namespace/podtemplates',
    describeRoute({
      description:
        "watch individual changes to a list of PodTemplate. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1NamespacedPodTemplateList',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/namespaces/:namespace/podtemplates/:name',
    describeRoute({
      description:
        "watch changes to an object of kind PodTemplate. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchCoreV1NamespacedPodTemplate',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/namespaces/:namespace/replicationcontrollers',
    describeRoute({
      description:
        "watch individual changes to a list of ReplicationController. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1NamespacedReplicationControllerList',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/namespaces/:namespace/replicationcontrollers/:name',
    describeRoute({
      description:
        "watch changes to an object of kind ReplicationController. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchCoreV1NamespacedReplicationController',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/namespaces/:namespace/resourcequotas',
    describeRoute({
      description:
        "watch individual changes to a list of ResourceQuota. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1NamespacedResourceQuotaList',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/namespaces/:namespace/resourcequotas/:name',
    describeRoute({
      description:
        "watch changes to an object of kind ResourceQuota. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchCoreV1NamespacedResourceQuota',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/namespaces/:namespace/secrets',
    describeRoute({
      description:
        "watch individual changes to a list of Secret. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1NamespacedSecretList',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/namespaces/:namespace/secrets/:name',
    describeRoute({
      description:
        "watch changes to an object of kind Secret. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchCoreV1NamespacedSecret',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/namespaces/:namespace/serviceaccounts',
    describeRoute({
      description:
        "watch individual changes to a list of ServiceAccount. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1NamespacedServiceAccountList',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/namespaces/:namespace/serviceaccounts/:name',
    describeRoute({
      description:
        "watch changes to an object of kind ServiceAccount. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchCoreV1NamespacedServiceAccount',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/namespaces/:namespace/services',
    describeRoute({
      description:
        "watch individual changes to a list of Service. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1NamespacedServiceList',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/namespaces/:namespace/services/:name',
    describeRoute({
      description:
        "watch changes to an object of kind Service. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchCoreV1NamespacedService',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/namespaces/:name',
    describeRoute({
      description:
        "watch changes to an object of kind Namespace. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchCoreV1Namespace',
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
      tags: ['core_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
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
    '/api/v1/watch/nodes',
    describeRoute({
      description:
        "watch individual changes to a list of Node. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1NodeList',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/nodes/:name',
    describeRoute({
      description:
        "watch changes to an object of kind Node. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchCoreV1Node',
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
      tags: ['core_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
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
    '/api/v1/watch/persistentvolumeclaims',
    describeRoute({
      description:
        "watch individual changes to a list of PersistentVolumeClaim. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1PersistentVolumeClaimListForAllNamespaces',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/persistentvolumes',
    describeRoute({
      description:
        "watch individual changes to a list of PersistentVolume. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1PersistentVolumeList',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/persistentvolumes/:name',
    describeRoute({
      description:
        "watch changes to an object of kind PersistentVolume. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchCoreV1PersistentVolume',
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
      tags: ['core_v1'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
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
    '/api/v1/watch/pods',
    describeRoute({
      description:
        "watch individual changes to a list of Pod. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1PodListForAllNamespaces',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/podtemplates',
    describeRoute({
      description:
        "watch individual changes to a list of PodTemplate. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1PodTemplateListForAllNamespaces',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/replicationcontrollers',
    describeRoute({
      description:
        "watch individual changes to a list of ReplicationController. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1ReplicationControllerListForAllNamespaces',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/resourcequotas',
    describeRoute({
      description:
        "watch individual changes to a list of ResourceQuota. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1ResourceQuotaListForAllNamespaces',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/secrets',
    describeRoute({
      description:
        "watch individual changes to a list of Secret. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1SecretListForAllNamespaces',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/serviceaccounts',
    describeRoute({
      description:
        "watch individual changes to a list of ServiceAccount. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1ServiceAccountListForAllNamespaces',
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
      tags: ['core_v1'],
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
    '/api/v1/watch/services',
    describeRoute({
      description:
        "watch individual changes to a list of Service. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchCoreV1ServiceListForAllNamespaces',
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
      tags: ['core_v1'],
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
