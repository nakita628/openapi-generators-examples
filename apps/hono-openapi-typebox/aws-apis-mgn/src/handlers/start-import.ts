import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UninitializedAccountExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ConflictExceptionSchema,
  ValidationExceptionSchema,
  StartImportResponseSchema,
  S3BucketNameSchema,
  AccountIDSchema,
  S3KeySchema,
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

export const startImportHandler = new Hono().post(
  '/StartImport',
  describeRoute({
    operationId: 'StartImport',
    description: 'Start import.',
    responses: {
      '202': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(StartImportResponseSchema)) },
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
      '483': {
        description: 'ServiceQuotaExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ServiceQuotaExceededExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'ConflictException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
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
        clientToken: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 64,
            description: 'Start import request client token.',
          }),
        ),
        s3BucketSource: Type.Object(
          {
            s3Bucket: Type.Optional(
              Type.Intersect([
                S3BucketNameSchema,
                Type.Any({ description: 'S3 bucket source s3 bucket.' }),
              ]),
            ),
            s3BucketOwner: Type.Optional(
              Type.Intersect([
                AccountIDSchema,
                Type.Any({ description: 'S3 bucket source s3 bucket owner.' }),
              ]),
            ),
            s3Key: Type.Optional(
              Type.Intersect([S3KeySchema, Type.Any({ description: 'S3 bucket source s3 key.' })]),
            ),
          },
          { description: 'S3 bucket source.' },
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
