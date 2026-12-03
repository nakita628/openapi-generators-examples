import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  S3BucketSchema,
  S3KeySchema,
  UpdateWorldTemplateResponseSchema,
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

export const updateWorldTemplateHandler = new Hono().post(
  '/updateWorldTemplate',
  describeRoute({
    operationId: 'UpdateWorldTemplate',
    description: 'Updates a world template.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UpdateWorldTemplateResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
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
        description: 'ThrottlingException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
        },
      },
      '483': {
        description: 'InternalServerException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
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
      }),
    ),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        template: Type.String({
          pattern: 'arn:.*',
          minLength: 1,
          maxLength: 1224,
          description: 'The Amazon Resource Name (arn) of the world template to update.',
        }),
        name: Type.Optional(
          Type.String({
            pattern: '.*',
            minLength: 0,
            maxLength: 255,
            description: 'The name of the template.',
          }),
        ),
        templateBody: Type.Optional(
          Type.String({
            pattern: '[\\S\\s]+',
            minLength: 1,
            maxLength: 262144,
            description: 'The world template body.',
          }),
        ),
        templateLocation: Type.Optional(
          Type.Object(
            {
              s3Bucket: Type.Optional(
                Type.Intersect([
                  S3BucketSchema,
                  Type.Any({ description: 'The Amazon S3 bucket name.' }),
                ]),
              ),
              s3Key: Type.Optional(
                Type.Intersect([
                  S3KeySchema,
                  Type.Any({
                    description: 'The list of S3 keys identifying the data source files.',
                  }),
                ]),
              ),
            },
            { description: 'Information about a template location.' },
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
