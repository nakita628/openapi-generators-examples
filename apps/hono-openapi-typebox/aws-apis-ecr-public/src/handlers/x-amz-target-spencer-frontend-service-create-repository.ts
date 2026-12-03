import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  UnsupportedCommandExceptionSchema,
  CreateRepositoryResponseSchema,
  CreateRepositoryRequestSchema,
  InvalidTagParameterExceptionSchema,
  TooManyTagsExceptionSchema,
  RepositoryAlreadyExistsExceptionSchema,
  LimitExceededExceptionSchema,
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

export const xAmzTargetSpencerFrontendServiceCreateRepositoryHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.CreateRepository',
  describeRoute({
    operationId: 'CreateRepository',
    description:
      'Creates a repository in a public registry. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/Repositories.html">Amazon ECR repositories</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CreateRepositoryResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ServerException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServerExceptionSchema)) },
        },
      },
      '481': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidTagParameterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidTagParameterExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'TooManyTagsException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(TooManyTagsExceptionSchema)) },
        },
      },
      '484': {
        description: 'RepositoryAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RepositoryAlreadyExistsExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'UnsupportedCommandException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UnsupportedCommandExceptionSchema)),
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
        'x-amz-target': Type.Literal('SpencerFrontendService.CreateRepository'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CreateRepositoryRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
