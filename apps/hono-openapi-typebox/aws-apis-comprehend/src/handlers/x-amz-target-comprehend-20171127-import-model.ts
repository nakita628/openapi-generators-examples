import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidRequestExceptionSchema,
  InternalServerExceptionSchema,
  ResourceUnavailableExceptionSchema,
  ResourceInUseExceptionSchema,
  TooManyTagsExceptionSchema,
  TooManyRequestsExceptionSchema,
  ResourceLimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  KmsKeyValidationExceptionSchema,
  ImportModelResponseSchema,
  ImportModelRequestSchema,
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

export const xAmzTargetComprehend20171127ImportModelHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.ImportModel',
  describeRoute({
    operationId: 'ImportModel',
    description:
      "<p>Creates a new custom model that replicates a source custom model that you import. The source model can be in your Amazon Web Services account or another one.</p> <p>If the source model is in another Amazon Web Services account, then it must have a resource-based policy that authorizes you to import it.</p> <p>The source model must be in the same Amazon Web Services Region that you're using when you import. You can't import a model that's in a different Region.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ImportModelResponseSchema)) },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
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
        description: 'ResourceInUseException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceInUseExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ResourceUnavailableException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceUnavailableExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'TooManyTagsException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(TooManyTagsExceptionSchema)) },
        },
      },
      '485': {
        description: 'TooManyRequestsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'ResourceLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceLimitExceededExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'KmsKeyValidationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(KmsKeyValidationExceptionSchema)),
          },
        },
      },
      '488': {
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
        'x-amz-target': Type.Literal('Comprehend_20171127.ImportModel'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(ImportModelRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
