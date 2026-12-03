import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UninitializedAccountExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  DescribeReplicationConfigurationTemplatesResponseSchema,
  ReplicationConfigurationTemplateIDSchema,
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

export const describeReplicationConfigurationTemplatesHandler = new Hono().post(
  '/DescribeReplicationConfigurationTemplates',
  describeRoute({
    operationId: 'DescribeReplicationConfigurationTemplates',
    description: 'Lists all ReplicationConfigurationTemplates, filtered by Source Server IDs.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(DescribeReplicationConfigurationTemplatesResponseSchema),
            ),
          },
        },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UninitializedAccountExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ValidationException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
        },
      },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        maxResults: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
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
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        maxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 1000,
            description: 'Request to describe Replication Configuration template by max results.',
          }),
        ),
        nextToken: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 2048,
            description: 'Request to describe Replication Configuration template by next token.',
          }),
        ),
        replicationConfigurationTemplateIDs: Type.Optional(
          Type.Array(ReplicationConfigurationTemplateIDSchema, {
            minItems: 0,
            maxItems: 200,
            description: 'Request to describe Replication Configuration template by template IDs.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
