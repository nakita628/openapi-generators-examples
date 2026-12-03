import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BatchGetRecordResponseSchema,
  BatchGetRecordIdentifierSchema,
  ValidationErrorSchema,
  InternalFailureSchema,
  ServiceUnavailableSchema,
  AccessForbiddenSchema,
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

export const batchGetRecordHandler = new Hono().post(
  '/BatchGetRecord',
  describeRoute({
    operationId: 'BatchGetRecord',
    description: 'Retrieves a batch of <code>Records</code> from a <code>FeatureGroup</code>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(BatchGetRecordResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ValidationError',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ValidationErrorSchema)) },
        },
      },
      '481': {
        description: 'InternalFailure',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InternalFailureSchema)) },
        },
      },
      '482': {
        description: 'ServiceUnavailable',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceUnavailableSchema)) },
        },
      },
      '483': {
        description: 'AccessForbidden',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessForbiddenSchema)) },
        },
      },
    },
  }),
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
        Identifiers: Type.Array(BatchGetRecordIdentifierSchema, {
          minItems: 1,
          maxItems: 10,
          description:
            'A list of <code>FeatureGroup</code> names, with their corresponding <code>RecordIdentifier</code> value, and Feature name that have been requested to be retrieved in batch.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
