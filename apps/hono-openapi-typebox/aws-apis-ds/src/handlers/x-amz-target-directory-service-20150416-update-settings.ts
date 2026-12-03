import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidParameterExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  DirectoryUnavailableExceptionSchema,
  UnsupportedOperationExceptionSchema,
  DirectoryDoesNotExistExceptionSchema,
  UpdateSettingsResultSchema,
  UpdateSettingsRequestSchema,
  IncompatibleSettingsExceptionSchema,
  UnsupportedSettingsExceptionSchema,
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

export const xAmzTargetDirectoryService20150416UpdateSettingsHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.UpdateSettings',
  describeRoute({
    operationId: 'UpdateSettings',
    description: 'Updates the configurable settings for the specified directory.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(UpdateSettingsResultSchema)) },
        },
      },
      '480': {
        description: 'DirectoryDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DirectoryDoesNotExistExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'UnsupportedOperationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UnsupportedOperationExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'DirectoryUnavailableException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DirectoryUnavailableExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'IncompatibleSettingsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(IncompatibleSettingsExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'UnsupportedSettingsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UnsupportedSettingsExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidParameterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'ClientException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientExceptionSchema)) },
        },
      },
      '487': {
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
        'x-amz-target': Type.Literal('DirectoryService_20150416.UpdateSettings'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(UpdateSettingsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
