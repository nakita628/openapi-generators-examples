import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidInputExceptionSchema,
  ResourceNumberLimitExceededExceptionSchema,
  InternalServiceExceptionSchema,
  EntityNotFoundExceptionSchema,
  OperationTimeoutExceptionSchema,
  GlueEncryptionExceptionSchema,
  ResourceNotReadyExceptionSchema,
  ConcurrentModificationExceptionSchema,
  UpdateTableResponseSchema,
  UpdateTableRequestSchema,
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

export const xAmzTargetAwsGlueUpdateTableHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.UpdateTable',
  describeRoute({
    operationId: 'UpdateTable',
    description: 'Updates a metadata table in the Data Catalog.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(UpdateTableResponseSchema)) },
        },
      },
      '480': {
        description: 'EntityNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EntityNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidInputException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidInputExceptionSchema)) },
        },
      },
      '482': {
        description: 'InternalServiceException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'OperationTimeoutException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OperationTimeoutExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'ResourceNumberLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNumberLimitExceededExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'GlueEncryptionException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(GlueEncryptionExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'ResourceNotReadyException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotReadyExceptionSchema)),
          },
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
        'x-amz-target': Type.Literal('AWSGlue.UpdateTable'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(UpdateTableRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
