import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  IoK8sApiFlowcontrolV1FlowSchemaSchema,
  IoK8sApiFlowcontrolV1FlowSchemaListSchema,
  IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema,
  IoK8sApiFlowcontrolV1PriorityLevelConfigurationListSchema,
  IoK8sApimachineryPkgApisMetaV1APIResourceListSchema,
  IoK8sApimachineryPkgApisMetaV1PatchSchema,
  IoK8sApimachineryPkgApisMetaV1StatusSchema,
  IoK8sApimachineryPkgApisMetaV1WatchEventSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const apisHandler = new Hono()
  .get(
    '/apis/flowcontrol.apiserver.k8s.io/v1/',
    describeRoute({
      description: 'get available resources',
      operationId: 'getFlowcontrolApiserverV1APIResources',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1APIResourceListSchema),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas',
    describeRoute({
      description: 'list or watch objects of kind FlowSchema',
      operationId: 'listFlowcontrolApiserverV1FlowSchema',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaListSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaListSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          allowWatchBookmarks: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          continue: Type.Optional(Type.String()),
          fieldSelector: Type.Optional(Type.String()),
          labelSelector: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          resourceVersion: Type.Optional(Type.String()),
          resourceVersionMatch: Type.Optional(Type.String()),
          sendInitialEvents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          shardSelector: Type.Optional(Type.String()),
          timeoutSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          watch: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas',
    describeRoute({
      description: 'create a FlowSchema',
      operationId: 'createFlowcontrolApiserverV1FlowSchema',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldManager: Type.Optional(Type.String()),
          fieldValidation: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas',
    describeRoute({
      description: 'delete collection of FlowSchema',
      operationId: 'deleteFlowcontrolApiserverV1CollectionFlowSchema',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          continue: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldSelector: Type.Optional(Type.String()),
          gracePeriodSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ignoreStoreReadErrorWithClusterBreakingPotential: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          labelSelector: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          orphanDependents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          propagationPolicy: Type.Optional(Type.String()),
          resourceVersion: Type.Optional(Type.String()),
          resourceVersionMatch: Type.Optional(Type.String()),
          sendInitialEvents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          shardSelector: Type.Optional(Type.String()),
          timeoutSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/:name',
    describeRoute({
      description: 'read the specified FlowSchema',
      operationId: 'readFlowcontrolApiserverV1FlowSchema',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ pretty: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/:name',
    describeRoute({
      description: 'replace the specified FlowSchema',
      operationId: 'replaceFlowcontrolApiserverV1FlowSchema',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldManager: Type.Optional(Type.String()),
          fieldValidation: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/:name',
    describeRoute({
      description: 'delete a FlowSchema',
      operationId: 'deleteFlowcontrolApiserverV1FlowSchema',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
          },
          description: 'OK',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          gracePeriodSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ignoreStoreReadErrorWithClusterBreakingPotential: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          orphanDependents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          propagationPolicy: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/:name',
    describeRoute({
      description: 'partially update the specified FlowSchema',
      operationId: 'patchFlowcontrolApiserverV1FlowSchema',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldManager: Type.Optional(Type.String()),
          fieldValidation: Type.Optional(Type.String()),
          force: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/:name/status',
    describeRoute({
      description: 'read status of the specified FlowSchema',
      operationId: 'readFlowcontrolApiserverV1FlowSchemaStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ pretty: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/:name/status',
    describeRoute({
      description: 'replace status of the specified FlowSchema',
      operationId: 'replaceFlowcontrolApiserverV1FlowSchemaStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldManager: Type.Optional(Type.String()),
          fieldValidation: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apis/flowcontrol.apiserver.k8s.io/v1/flowschemas/:name/status',
    describeRoute({
      description: 'partially update status of the specified FlowSchema',
      operationId: 'patchFlowcontrolApiserverV1FlowSchemaStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiFlowcontrolV1FlowSchemaSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldManager: Type.Optional(Type.String()),
          fieldValidation: Type.Optional(Type.String()),
          force: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations',
    describeRoute({
      description: 'list or watch objects of kind PriorityLevelConfiguration',
      operationId: 'listFlowcontrolApiserverV1PriorityLevelConfiguration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationListSchema),
              ),
            },
            'application/cbor-seq': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationListSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationListSchema),
              ),
            },
            'application/json;stream=watch': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationListSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationListSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationListSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationListSchema),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          allowWatchBookmarks: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          continue: Type.Optional(Type.String()),
          fieldSelector: Type.Optional(Type.String()),
          labelSelector: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          resourceVersion: Type.Optional(Type.String()),
          resourceVersionMatch: Type.Optional(Type.String()),
          sendInitialEvents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          shardSelector: Type.Optional(Type.String()),
          timeoutSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          watch: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations',
    describeRoute({
      description: 'create a PriorityLevelConfiguration',
      operationId: 'createFlowcontrolApiserverV1PriorityLevelConfiguration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldManager: Type.Optional(Type.String()),
          fieldValidation: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations',
    describeRoute({
      description: 'delete collection of PriorityLevelConfiguration',
      operationId: 'deleteFlowcontrolApiserverV1CollectionPriorityLevelConfiguration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          continue: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldSelector: Type.Optional(Type.String()),
          gracePeriodSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ignoreStoreReadErrorWithClusterBreakingPotential: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          labelSelector: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          orphanDependents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          propagationPolicy: Type.Optional(Type.String()),
          resourceVersion: Type.Optional(Type.String()),
          resourceVersionMatch: Type.Optional(Type.String()),
          sendInitialEvents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          shardSelector: Type.Optional(Type.String()),
          timeoutSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/:name',
    describeRoute({
      description: 'read the specified PriorityLevelConfiguration',
      operationId: 'readFlowcontrolApiserverV1PriorityLevelConfiguration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ pretty: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/:name',
    describeRoute({
      description: 'replace the specified PriorityLevelConfiguration',
      operationId: 'replaceFlowcontrolApiserverV1PriorityLevelConfiguration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldManager: Type.Optional(Type.String()),
          fieldValidation: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/:name',
    describeRoute({
      description: 'delete a PriorityLevelConfiguration',
      operationId: 'deleteFlowcontrolApiserverV1PriorityLevelConfiguration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
          },
          description: 'OK',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1StatusSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          gracePeriodSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          ignoreStoreReadErrorWithClusterBreakingPotential: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          orphanDependents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          propagationPolicy: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/:name',
    describeRoute({
      description: 'partially update the specified PriorityLevelConfiguration',
      operationId: 'patchFlowcontrolApiserverV1PriorityLevelConfiguration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldManager: Type.Optional(Type.String()),
          fieldValidation: Type.Optional(Type.String()),
          force: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/:name/status',
    describeRoute({
      description: 'read status of the specified PriorityLevelConfiguration',
      operationId: 'readFlowcontrolApiserverV1PriorityLevelConfigurationStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ pretty: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/:name/status',
    describeRoute({
      description: 'replace status of the specified PriorityLevelConfiguration',
      operationId: 'replaceFlowcontrolApiserverV1PriorityLevelConfigurationStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldManager: Type.Optional(Type.String()),
          fieldValidation: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/apis/flowcontrol.apiserver.k8s.io/v1/prioritylevelconfigurations/:name/status',
    describeRoute({
      description: 'partially update status of the specified PriorityLevelConfiguration',
      operationId: 'patchFlowcontrolApiserverV1PriorityLevelConfigurationStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiFlowcontrolV1PriorityLevelConfigurationSchema),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          pretty: Type.Optional(Type.String()),
          dryRun: Type.Optional(Type.String()),
          fieldManager: Type.Optional(Type.String()),
          fieldValidation: Type.Optional(Type.String()),
          force: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1PatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/flowcontrol.apiserver.k8s.io/v1/watch/flowschemas',
    describeRoute({
      description:
        "watch individual changes to a list of FlowSchema. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchFlowcontrolApiserverV1FlowSchemaList',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allowWatchBookmarks: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          continue: Type.Optional(Type.String()),
          fieldSelector: Type.Optional(Type.String()),
          labelSelector: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pretty: Type.Optional(Type.String()),
          resourceVersion: Type.Optional(Type.String()),
          resourceVersionMatch: Type.Optional(Type.String()),
          sendInitialEvents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          shardSelector: Type.Optional(Type.String()),
          timeoutSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          watch: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/flowcontrol.apiserver.k8s.io/v1/watch/flowschemas/:name',
    describeRoute({
      description:
        "watch changes to an object of kind FlowSchema. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchFlowcontrolApiserverV1FlowSchema',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allowWatchBookmarks: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          continue: Type.Optional(Type.String()),
          fieldSelector: Type.Optional(Type.String()),
          labelSelector: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pretty: Type.Optional(Type.String()),
          resourceVersion: Type.Optional(Type.String()),
          resourceVersionMatch: Type.Optional(Type.String()),
          sendInitialEvents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          shardSelector: Type.Optional(Type.String()),
          timeoutSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          watch: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/flowcontrol.apiserver.k8s.io/v1/watch/prioritylevelconfigurations',
    describeRoute({
      description:
        "watch individual changes to a list of PriorityLevelConfiguration. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchFlowcontrolApiserverV1PriorityLevelConfigurationList',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allowWatchBookmarks: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          continue: Type.Optional(Type.String()),
          fieldSelector: Type.Optional(Type.String()),
          labelSelector: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pretty: Type.Optional(Type.String()),
          resourceVersion: Type.Optional(Type.String()),
          resourceVersionMatch: Type.Optional(Type.String()),
          sendInitialEvents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          shardSelector: Type.Optional(Type.String()),
          timeoutSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          watch: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/flowcontrol.apiserver.k8s.io/v1/watch/prioritylevelconfigurations/:name',
    describeRoute({
      description:
        "watch changes to an object of kind PriorityLevelConfiguration. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchFlowcontrolApiserverV1PriorityLevelConfiguration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApimachineryPkgApisMetaV1WatchEventSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['flowcontrolApiserver_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          allowWatchBookmarks: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          continue: Type.Optional(Type.String()),
          fieldSelector: Type.Optional(Type.String()),
          labelSelector: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pretty: Type.Optional(Type.String()),
          resourceVersion: Type.Optional(Type.String()),
          resourceVersionMatch: Type.Optional(Type.String()),
          sendInitialEvents: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          shardSelector: Type.Optional(Type.String()),
          timeoutSeconds: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          watch: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
