import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BatchDeleteClusterSnapshotsResultSchema,
  DeleteClusterSnapshotMessageSchema,
  BatchDeleteRequestSizeExceededFaultSchema,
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

export const actionBatchDeleteClusterSnapshotsHandler = new Hono()
  .get(
    '/#Action=BatchDeleteClusterSnapshots',
    describeRoute({
      operationId: 'GET_BatchDeleteClusterSnapshots',
      description: 'Deletes a set of cluster snapshots.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(BatchDeleteClusterSnapshotsResultSchema)),
            },
          },
        },
        '480': {
          description: 'BatchDeleteRequestSizeExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(BatchDeleteRequestSizeExceededFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Identifiers: Type.Array(Type.Intersect([DeleteClusterSnapshotMessageSchema, Type.Any()])),
          Action: Type.Literal('BatchDeleteClusterSnapshots'),
          Version: Type.Literal('2012-12-01'),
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
    '/#Action=BatchDeleteClusterSnapshots',
    describeRoute({
      operationId: 'POST_BatchDeleteClusterSnapshots',
      description: 'Deletes a set of cluster snapshots.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(BatchDeleteClusterSnapshotsResultSchema)),
            },
          },
        },
        '480': {
          description: 'BatchDeleteRequestSizeExceededFault',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(BatchDeleteRequestSizeExceededFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('BatchDeleteClusterSnapshots'),
          Version: Type.Literal('2012-12-01'),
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
