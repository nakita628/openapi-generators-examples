import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  IoK8sApiResourceV1DeviceClassSchema,
  IoK8sApiResourceV1DeviceClassListSchema,
  IoK8sApiResourceV1DeviceTaintRuleSchema,
  IoK8sApiResourceV1DeviceTaintRuleListSchema,
  IoK8sApiResourceV1ResourceClaimSchema,
  IoK8sApiResourceV1ResourceClaimListSchema,
  IoK8sApiResourceV1ResourceClaimTemplateSchema,
  IoK8sApiResourceV1ResourceClaimTemplateListSchema,
  IoK8sApiResourceV1ResourceSliceSchema,
  IoK8sApiResourceV1ResourceSliceListSchema,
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
    '/apis/resource.k8s.io/v1/',
    describeRoute({
      description: 'get available resources',
      operationId: 'getResourceV1APIResources',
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
      tags: ['resource_v1'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/resource.k8s.io/v1/deviceclasses',
    describeRoute({
      description: 'list or watch objects of kind DeviceClass',
      operationId: 'listResourceV1DeviceClass',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassListSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassListSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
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
    '/apis/resource.k8s.io/v1/deviceclasses',
    describeRoute({
      description: 'create a DeviceClass',
      operationId: 'createResourceV1DeviceClass',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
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
    '/apis/resource.k8s.io/v1/deviceclasses',
    describeRoute({
      description: 'delete collection of DeviceClass',
      operationId: 'deleteResourceV1CollectionDeviceClass',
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
      tags: ['resource_v1'],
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
    '/apis/resource.k8s.io/v1/deviceclasses/:name',
    describeRoute({
      description: 'read the specified DeviceClass',
      operationId: 'readResourceV1DeviceClass',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ pretty: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/resource.k8s.io/v1/deviceclasses/:name',
    describeRoute({
      description: 'replace the specified DeviceClass',
      operationId: 'replaceResourceV1DeviceClass',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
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
    '/apis/resource.k8s.io/v1/deviceclasses/:name',
    describeRoute({
      description: 'delete a DeviceClass',
      operationId: 'deleteResourceV1DeviceClass',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
          },
          description: 'OK',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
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
    '/apis/resource.k8s.io/v1/deviceclasses/:name',
    describeRoute({
      description: 'partially update the specified DeviceClass',
      operationId: 'patchResourceV1DeviceClass',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceClassSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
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
    '/apis/resource.k8s.io/v1/devicetaintrules',
    describeRoute({
      description: 'list or watch objects of kind DeviceTaintRule',
      operationId: 'listResourceV1DeviceTaintRule',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleListSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleListSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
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
    '/apis/resource.k8s.io/v1/devicetaintrules',
    describeRoute({
      description: 'create a DeviceTaintRule',
      operationId: 'createResourceV1DeviceTaintRule',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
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
    '/apis/resource.k8s.io/v1/devicetaintrules',
    describeRoute({
      description: 'delete collection of DeviceTaintRule',
      operationId: 'deleteResourceV1CollectionDeviceTaintRule',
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
      tags: ['resource_v1'],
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
    '/apis/resource.k8s.io/v1/devicetaintrules/:name',
    describeRoute({
      description: 'read the specified DeviceTaintRule',
      operationId: 'readResourceV1DeviceTaintRule',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ pretty: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/resource.k8s.io/v1/devicetaintrules/:name',
    describeRoute({
      description: 'replace the specified DeviceTaintRule',
      operationId: 'replaceResourceV1DeviceTaintRule',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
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
    '/apis/resource.k8s.io/v1/devicetaintrules/:name',
    describeRoute({
      description: 'delete a DeviceTaintRule',
      operationId: 'deleteResourceV1DeviceTaintRule',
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
      tags: ['resource_v1'],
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
    '/apis/resource.k8s.io/v1/devicetaintrules/:name',
    describeRoute({
      description: 'partially update the specified DeviceTaintRule',
      operationId: 'patchResourceV1DeviceTaintRule',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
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
    '/apis/resource.k8s.io/v1/devicetaintrules/:name/status',
    describeRoute({
      description: 'read status of the specified DeviceTaintRule',
      operationId: 'readResourceV1DeviceTaintRuleStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ pretty: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/resource.k8s.io/v1/devicetaintrules/:name/status',
    describeRoute({
      description: 'replace status of the specified DeviceTaintRule',
      operationId: 'replaceResourceV1DeviceTaintRuleStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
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
    '/apis/resource.k8s.io/v1/devicetaintrules/:name/status',
    describeRoute({
      description: 'partially update status of the specified DeviceTaintRule',
      operationId: 'patchResourceV1DeviceTaintRuleStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1DeviceTaintRuleSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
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
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaims',
    describeRoute({
      description: 'list or watch objects of kind ResourceClaim',
      operationId: 'listResourceV1NamespacedResourceClaim',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimListSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimListSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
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
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaims',
    describeRoute({
      description: 'create a ResourceClaim',
      operationId: 'createResourceV1NamespacedResourceClaim',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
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
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaims',
    describeRoute({
      description: 'delete collection of ResourceClaim',
      operationId: 'deleteResourceV1CollectionNamespacedResourceClaim',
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
      tags: ['resource_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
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
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaims/:name',
    describeRoute({
      description: 'read the specified ResourceClaim',
      operationId: 'readResourceV1NamespacedResourceClaim',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ name: Type.String(), namespace: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ pretty: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaims/:name',
    describeRoute({
      description: 'replace the specified ResourceClaim',
      operationId: 'replaceResourceV1NamespacedResourceClaim',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ name: Type.String(), namespace: Type.String() })),
    ),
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
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaims/:name',
    describeRoute({
      description: 'delete a ResourceClaim',
      operationId: 'deleteResourceV1NamespacedResourceClaim',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
          },
          description: 'OK',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ name: Type.String(), namespace: Type.String() })),
    ),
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
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaims/:name',
    describeRoute({
      description: 'partially update the specified ResourceClaim',
      operationId: 'patchResourceV1NamespacedResourceClaim',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ name: Type.String(), namespace: Type.String() })),
    ),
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
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaims/:name/status',
    describeRoute({
      description: 'read status of the specified ResourceClaim',
      operationId: 'readResourceV1NamespacedResourceClaimStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ name: Type.String(), namespace: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ pretty: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaims/:name/status',
    describeRoute({
      description: 'replace status of the specified ResourceClaim',
      operationId: 'replaceResourceV1NamespacedResourceClaimStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ name: Type.String(), namespace: Type.String() })),
    ),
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
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaims/:name/status',
    describeRoute({
      description: 'partially update status of the specified ResourceClaim',
      operationId: 'patchResourceV1NamespacedResourceClaimStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ name: Type.String(), namespace: Type.String() })),
    ),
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
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaimtemplates',
    describeRoute({
      description: 'list or watch objects of kind ResourceClaimTemplate',
      operationId: 'listResourceV1NamespacedResourceClaimTemplate',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateListSchema),
              ),
            },
            'application/cbor-seq': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateListSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateListSchema),
              ),
            },
            'application/json;stream=watch': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateListSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateListSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateListSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateListSchema),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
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
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaimtemplates',
    describeRoute({
      description: 'create a ResourceClaimTemplate',
      operationId: 'createResourceV1NamespacedResourceClaimTemplate',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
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
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaimtemplates',
    describeRoute({
      description: 'delete collection of ResourceClaimTemplate',
      operationId: 'deleteResourceV1CollectionNamespacedResourceClaimTemplate',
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
      tags: ['resource_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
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
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaimtemplates/:name',
    describeRoute({
      description: 'read the specified ResourceClaimTemplate',
      operationId: 'readResourceV1NamespacedResourceClaimTemplate',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ name: Type.String(), namespace: Type.String() })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ pretty: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaimtemplates/:name',
    describeRoute({
      description: 'replace the specified ResourceClaimTemplate',
      operationId: 'replaceResourceV1NamespacedResourceClaimTemplate',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ name: Type.String(), namespace: Type.String() })),
    ),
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
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaimtemplates/:name',
    describeRoute({
      description: 'delete a ResourceClaimTemplate',
      operationId: 'deleteResourceV1NamespacedResourceClaimTemplate',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
          },
          description: 'OK',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ name: Type.String(), namespace: Type.String() })),
    ),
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
    '/apis/resource.k8s.io/v1/namespaces/:namespace/resourceclaimtemplates/:name',
    describeRoute({
      description: 'partially update the specified ResourceClaimTemplate',
      operationId: 'patchResourceV1NamespacedResourceClaimTemplate',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ name: Type.String(), namespace: Type.String() })),
    ),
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
    '/apis/resource.k8s.io/v1/resourceclaims',
    describeRoute({
      description: 'list or watch objects of kind ResourceClaim',
      operationId: 'listResourceV1ResourceClaimForAllNamespaces',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimListSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimListSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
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
    '/apis/resource.k8s.io/v1/resourceclaimtemplates',
    describeRoute({
      description: 'list or watch objects of kind ResourceClaimTemplate',
      operationId: 'listResourceV1ResourceClaimTemplateForAllNamespaces',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateListSchema),
              ),
            },
            'application/cbor-seq': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateListSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateListSchema),
              ),
            },
            'application/json;stream=watch': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateListSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateListSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateListSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiResourceV1ResourceClaimTemplateListSchema),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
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
    '/apis/resource.k8s.io/v1/resourceslices',
    describeRoute({
      description: 'list or watch objects of kind ResourceSlice',
      operationId: 'listResourceV1ResourceSlice',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceListSchema)),
            },
            'application/cbor-seq': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceListSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceListSchema)),
            },
            'application/json;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceListSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceListSchema)),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceListSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceListSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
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
    '/apis/resource.k8s.io/v1/resourceslices',
    describeRoute({
      description: 'create a ResourceSlice',
      operationId: 'createResourceV1ResourceSlice',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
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
    '/apis/resource.k8s.io/v1/resourceslices',
    describeRoute({
      description: 'delete collection of ResourceSlice',
      operationId: 'deleteResourceV1CollectionResourceSlice',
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
      tags: ['resource_v1'],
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
    '/apis/resource.k8s.io/v1/resourceslices/:name',
    describeRoute({
      description: 'read the specified ResourceSlice',
      operationId: 'readResourceV1ResourceSlice',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ pretty: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/resource.k8s.io/v1/resourceslices/:name',
    describeRoute({
      description: 'replace the specified ResourceSlice',
      operationId: 'replaceResourceV1ResourceSlice',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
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
    '/apis/resource.k8s.io/v1/resourceslices/:name',
    describeRoute({
      description: 'delete a ResourceSlice',
      operationId: 'deleteResourceV1ResourceSlice',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
          },
          description: 'OK',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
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
    '/apis/resource.k8s.io/v1/resourceslices/:name',
    describeRoute({
      description: 'partially update the specified ResourceSlice',
      operationId: 'patchResourceV1ResourceSlice',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
            'application/json': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
            'application/yaml': {
              schema: resolver(toStandardSchemaV1(IoK8sApiResourceV1ResourceSliceSchema)),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['resource_v1'],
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
    '/apis/resource.k8s.io/v1/watch/deviceclasses',
    describeRoute({
      description:
        "watch individual changes to a list of DeviceClass. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchResourceV1DeviceClassList',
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
      tags: ['resource_v1'],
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
    '/apis/resource.k8s.io/v1/watch/deviceclasses/:name',
    describeRoute({
      description:
        "watch changes to an object of kind DeviceClass. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchResourceV1DeviceClass',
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
      tags: ['resource_v1'],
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
    '/apis/resource.k8s.io/v1/watch/devicetaintrules',
    describeRoute({
      description:
        "watch individual changes to a list of DeviceTaintRule. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchResourceV1DeviceTaintRuleList',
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
      tags: ['resource_v1'],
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
    '/apis/resource.k8s.io/v1/watch/devicetaintrules/:name',
    describeRoute({
      description:
        "watch changes to an object of kind DeviceTaintRule. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchResourceV1DeviceTaintRule',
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
      tags: ['resource_v1'],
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
    '/apis/resource.k8s.io/v1/watch/namespaces/:namespace/resourceclaims',
    describeRoute({
      description:
        "watch individual changes to a list of ResourceClaim. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchResourceV1NamespacedResourceClaimList',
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
      tags: ['resource_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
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
    '/apis/resource.k8s.io/v1/watch/namespaces/:namespace/resourceclaims/:name',
    describeRoute({
      description:
        "watch changes to an object of kind ResourceClaim. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchResourceV1NamespacedResourceClaim',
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
      tags: ['resource_v1'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ name: Type.String(), namespace: Type.String() })),
    ),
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
    '/apis/resource.k8s.io/v1/watch/namespaces/:namespace/resourceclaimtemplates',
    describeRoute({
      description:
        "watch individual changes to a list of ResourceClaimTemplate. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchResourceV1NamespacedResourceClaimTemplateList',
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
      tags: ['resource_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ namespace: Type.String() }))),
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
    '/apis/resource.k8s.io/v1/watch/namespaces/:namespace/resourceclaimtemplates/:name',
    describeRoute({
      description:
        "watch changes to an object of kind ResourceClaimTemplate. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchResourceV1NamespacedResourceClaimTemplate',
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
      tags: ['resource_v1'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ name: Type.String(), namespace: Type.String() })),
    ),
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
    '/apis/resource.k8s.io/v1/watch/resourceclaims',
    describeRoute({
      description:
        "watch individual changes to a list of ResourceClaim. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchResourceV1ResourceClaimListForAllNamespaces',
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
      tags: ['resource_v1'],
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
    '/apis/resource.k8s.io/v1/watch/resourceclaimtemplates',
    describeRoute({
      description:
        "watch individual changes to a list of ResourceClaimTemplate. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchResourceV1ResourceClaimTemplateListForAllNamespaces',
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
      tags: ['resource_v1'],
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
    '/apis/resource.k8s.io/v1/watch/resourceslices',
    describeRoute({
      description:
        "watch individual changes to a list of ResourceSlice. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchResourceV1ResourceSliceList',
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
      tags: ['resource_v1'],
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
    '/apis/resource.k8s.io/v1/watch/resourceslices/:name',
    describeRoute({
      description:
        "watch changes to an object of kind ResourceSlice. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchResourceV1ResourceSlice',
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
      tags: ['resource_v1'],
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
