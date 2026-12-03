import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DBInstanceNotFoundFaultSchema,
  DBSnapshotNotFoundFaultSchema,
  DBClusterNotFoundFaultSchema,
  StringSchema,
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

export const actionRemoveTagsFromResourceHandler = new Hono()
  .get(
    '/#Action=RemoveTagsFromResource',
    describeRoute({
      operationId: 'GET_RemoveTagsFromResource',
      description: 'Removes metadata tags from an Amazon DocumentDB resource.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'DBInstanceNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBInstanceNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'DBSnapshotNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBSnapshotNotFoundFaultSchema)) },
          },
        },
        '482': {
          description: 'DBClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBClusterNotFoundFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ResourceName: Type.String(),
          TagKeys: Type.Array(StringSchema),
          Action: Type.Literal('RemoveTagsFromResource'),
          Version: Type.Literal('2014-10-31'),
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
    '/#Action=RemoveTagsFromResource',
    describeRoute({
      operationId: 'POST_RemoveTagsFromResource',
      description: 'Removes metadata tags from an Amazon DocumentDB resource.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'DBInstanceNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBInstanceNotFoundFaultSchema)) },
          },
        },
        '481': {
          description: 'DBSnapshotNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBSnapshotNotFoundFaultSchema)) },
          },
        },
        '482': {
          description: 'DBClusterNotFoundFault',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DBClusterNotFoundFaultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('RemoveTagsFromResource'),
          Version: Type.Literal('2014-10-31'),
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
