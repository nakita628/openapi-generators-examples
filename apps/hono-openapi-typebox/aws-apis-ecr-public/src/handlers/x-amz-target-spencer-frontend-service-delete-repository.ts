import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  RepositoryNotFoundExceptionSchema,
  InvalidParameterExceptionSchema,
  ServerExceptionSchema,
  UnsupportedCommandExceptionSchema,
  DeleteRepositoryResponseSchema,
  DeleteRepositoryRequestSchema,
  RepositoryNotEmptyExceptionSchema,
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

export const xAmzTargetSpencerFrontendServiceDeleteRepositoryHandler = new Hono().post(
  '/#X-Amz-Target=SpencerFrontendService.DeleteRepository',
  describeRoute({
    operationId: 'DeleteRepository',
    description:
      'Deletes a repository in a public registry. If the repository contains images, you must either manually delete all images in the repository or use the <code>force</code> option. This option deletes all images on your behalf before deleting the repository.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeleteRepositoryResponseSchema)),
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
        description: 'RepositoryNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RepositoryNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'RepositoryNotEmptyException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RepositoryNotEmptyExceptionSchema)),
          },
        },
      },
      '484': {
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
        'x-amz-target': Type.Literal('SpencerFrontendService.DeleteRepository'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(DeleteRepositoryRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
