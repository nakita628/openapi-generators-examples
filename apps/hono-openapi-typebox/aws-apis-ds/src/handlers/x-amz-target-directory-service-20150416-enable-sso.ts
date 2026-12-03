import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EntityDoesNotExistExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  AuthenticationFailedExceptionSchema,
  InsufficientPermissionsExceptionSchema,
  EnableSsoResultSchema,
  EnableSsoRequestSchema,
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

export const xAmzTargetDirectoryService20150416EnableSsoHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.EnableSso',
  describeRoute({
    operationId: 'EnableSso',
    description:
      'Enables single sign-on for a directory. Single sign-on allows users in your directory to access certain Amazon Web Services services from a computer joined to the directory without having to enter their credentials separately.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(EnableSsoResultSchema)) },
        },
      },
      '480': {
        description: 'EntityDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EntityDoesNotExistExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InsufficientPermissionsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InsufficientPermissionsExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'AuthenticationFailedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AuthenticationFailedExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ClientException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientExceptionSchema)) },
        },
      },
      '484': {
        description: 'ServiceException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ServiceExceptionSchema)) },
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
        'x-amz-target': Type.Literal('DirectoryService_20150416.EnableSso'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(EnableSsoRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
