import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TagSchema,
  CacheClusterNotFoundFaultSchema,
  InvalidReplicationGroupStateFaultSchema,
  ReplicationGroupNotFoundFaultSchema,
  TagQuotaPerResourceExceededSchema,
  InvalidParameterValueExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  SnapshotAlreadyExistsFaultSchema,
  SnapshotQuotaExceededFaultSchema,
  InvalidCacheClusterStateFaultSchema,
  CreateSnapshotResultSchema,
  SnapshotFeatureNotSupportedFaultSchema,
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

export const actionCreateSnapshotHandler = new Hono()
  .get(
    '/#Action=CreateSnapshot',
    describeRoute({
      operationId: 'GET_CreateSnapshot',
      description:
        '<p>Creates a copy of an entire cluster or replication group at a specific moment in time.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CreateSnapshotResultSchema)) },
          },
        },
        '480': {
          description: 'SnapshotAlreadyExistsFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SnapshotAlreadyExistsFaultSchema)) },
          },
        },
        '481': {
          description: 'CacheClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CacheClusterNotFoundFaultSchema)) },
          },
        },
        '482': {
          description: 'ReplicationGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReplicationGroupNotFoundFaultSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidCacheClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidCacheClusterStateFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidReplicationGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidReplicationGroupStateFaultSchema)),
            },
          },
        },
        '485': {
          description: 'SnapshotQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SnapshotQuotaExceededFaultSchema)) },
          },
        },
        '486': {
          description: 'SnapshotFeatureNotSupportedFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SnapshotFeatureNotSupportedFaultSchema)),
            },
          },
        },
        '487': {
          description: 'TagQuotaPerResourceExceeded',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TagQuotaPerResourceExceededSchema)) },
          },
        },
        '488': {
          description: 'InvalidParameterCombinationException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterCombinationExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ReplicationGroupId: Type.Optional(Type.String()),
          CacheClusterId: Type.Optional(Type.String()),
          SnapshotName: Type.String(),
          KmsKeyId: Type.Optional(Type.String()),
          Tags: Type.Optional(Type.Array(Type.Intersect([TagSchema, Type.Any()]))),
          Action: Type.Literal('CreateSnapshot'),
          Version: Type.Literal('2015-02-02'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateSnapshot',
    describeRoute({
      operationId: 'POST_CreateSnapshot',
      description:
        '<p>Creates a copy of an entire cluster or replication group at a specific moment in time.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CreateSnapshotResultSchema)) },
          },
        },
        '480': {
          description: 'SnapshotAlreadyExistsFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SnapshotAlreadyExistsFaultSchema)) },
          },
        },
        '481': {
          description: 'CacheClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CacheClusterNotFoundFaultSchema)) },
          },
        },
        '482': {
          description: 'ReplicationGroupNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ReplicationGroupNotFoundFaultSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidCacheClusterStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidCacheClusterStateFaultSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidReplicationGroupStateFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidReplicationGroupStateFaultSchema)),
            },
          },
        },
        '485': {
          description: 'SnapshotQuotaExceededFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(SnapshotQuotaExceededFaultSchema)) },
          },
        },
        '486': {
          description: 'SnapshotFeatureNotSupportedFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(SnapshotFeatureNotSupportedFaultSchema)),
            },
          },
        },
        '487': {
          description: 'TagQuotaPerResourceExceeded',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(TagQuotaPerResourceExceededSchema)) },
          },
        },
        '488': {
          description: 'InvalidParameterCombinationException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterCombinationExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'InvalidParameterValueException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('CreateSnapshot'),
          Version: Type.Literal('2015-02-02'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
