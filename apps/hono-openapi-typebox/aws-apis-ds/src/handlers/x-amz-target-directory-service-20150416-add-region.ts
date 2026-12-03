import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidParameterExceptionSchema,
  EntityDoesNotExistExceptionSchema,
  ClientExceptionSchema,
  ServiceExceptionSchema,
  DirectoryUnavailableExceptionSchema,
  AddRegionResultSchema,
  AddRegionRequestSchema,
  DirectoryAlreadyInRegionExceptionSchema,
  UnsupportedOperationExceptionSchema,
  DirectoryDoesNotExistExceptionSchema,
  RegionLimitExceededExceptionSchema,
  AccessDeniedExceptionSchema,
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

export const xAmzTargetDirectoryService20150416AddRegionHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.AddRegion',
  describeRoute({
    operationId: 'AddRegion',
    description: 'Adds two domain controllers in the specified Region for the specified directory.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AddRegionResultSchema)) },
        },
      },
      '480': {
        description: 'DirectoryUnavailableException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DirectoryUnavailableExceptionSchema)),
          },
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
        description: 'EntityDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(EntityDoesNotExistExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'DirectoryAlreadyInRegionException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DirectoryAlreadyInRegionExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'UnsupportedOperationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UnsupportedOperationExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'DirectoryDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DirectoryDoesNotExistExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'RegionLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RegionLimitExceededExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'AccessDeniedException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)) },
        },
      },
      '488': {
        description: 'ClientException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientExceptionSchema)) },
        },
      },
      '489': {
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
        'x-amz-target': Type.Literal('DirectoryService_20150416.AddRegion'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(AddRegionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
