import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  IoK8sApiStoragemigrationV1StorageVersionMigrationSchema,
  IoK8sApiStoragemigrationV1StorageVersionMigrationListSchema,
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
    '/apis/storagemigration.k8s.io/v1/',
    describeRoute({
      description: 'get available resources',
      operationId: 'getStoragemigrationV1APIResources',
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
      tags: ['storagemigration_v1'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations',
    describeRoute({
      description: 'list or watch objects of kind StorageVersionMigration',
      operationId: 'listStoragemigrationV1StorageVersionMigration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationListSchema),
              ),
            },
            'application/cbor-seq': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationListSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationListSchema),
              ),
            },
            'application/json;stream=watch': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationListSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationListSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf;stream=watch': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationListSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationListSchema),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['storagemigration_v1'],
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
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations',
    describeRoute({
      description: 'create a StorageVersionMigration',
      operationId: 'createStoragemigrationV1StorageVersionMigration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
          },
          description: 'Created',
        },
        '202': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
          },
          description: 'Accepted',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['storagemigration_v1'],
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
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations',
    describeRoute({
      description: 'delete collection of StorageVersionMigration',
      operationId: 'deleteStoragemigrationV1CollectionStorageVersionMigration',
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
      tags: ['storagemigration_v1'],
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
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/:name',
    describeRoute({
      description: 'read the specified StorageVersionMigration',
      operationId: 'readStoragemigrationV1StorageVersionMigration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['storagemigration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ pretty: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/:name',
    describeRoute({
      description: 'replace the specified StorageVersionMigration',
      operationId: 'replaceStoragemigrationV1StorageVersionMigration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['storagemigration_v1'],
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
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/:name',
    describeRoute({
      description: 'delete a StorageVersionMigration',
      operationId: 'deleteStoragemigrationV1StorageVersionMigration',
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
      tags: ['storagemigration_v1'],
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
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/:name',
    describeRoute({
      description: 'partially update the specified StorageVersionMigration',
      operationId: 'patchStoragemigrationV1StorageVersionMigration',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['storagemigration_v1'],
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
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/:name/status',
    describeRoute({
      description: 'read status of the specified StorageVersionMigration',
      operationId: 'readStoragemigrationV1StorageVersionMigrationStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['storagemigration_v1'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ pretty: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/:name/status',
    describeRoute({
      description: 'replace status of the specified StorageVersionMigration',
      operationId: 'replaceStoragemigrationV1StorageVersionMigrationStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['storagemigration_v1'],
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
    '/apis/storagemigration.k8s.io/v1/storageversionmigrations/:name/status',
    describeRoute({
      description: 'partially update status of the specified StorageVersionMigration',
      operationId: 'patchStoragemigrationV1StorageVersionMigrationStatus',
      responses: {
        '200': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
          },
          description: 'OK',
        },
        '201': {
          content: {
            'application/cbor': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/vnd.kubernetes.protobuf': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
            'application/yaml': {
              schema: resolver(
                toStandardSchemaV1(IoK8sApiStoragemigrationV1StorageVersionMigrationSchema),
              ),
            },
          },
          description: 'Created',
        },
        '401': { description: 'Unauthorized' },
      },
      tags: ['storagemigration_v1'],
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
    '/apis/storagemigration.k8s.io/v1/watch/storageversionmigrations',
    describeRoute({
      description:
        "watch individual changes to a list of StorageVersionMigration. deprecated: use the 'watch' parameter with a list operation instead.",
      operationId: 'watchStoragemigrationV1StorageVersionMigrationList',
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
      tags: ['storagemigration_v1'],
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
    '/apis/storagemigration.k8s.io/v1/watch/storageversionmigrations/:name',
    describeRoute({
      description:
        "watch changes to an object of kind StorageVersionMigration. deprecated: use the 'watch' parameter with a list operation instead, filtered to a single item with the 'fieldSelector' parameter.",
      operationId: 'watchStoragemigrationV1StorageVersionMigration',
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
      tags: ['storagemigration_v1'],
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
