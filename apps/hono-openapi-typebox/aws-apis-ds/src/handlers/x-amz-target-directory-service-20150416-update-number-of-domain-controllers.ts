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
  UnsupportedOperationExceptionSchema,
  UpdateNumberOfDomainControllersResultSchema,
  UpdateNumberOfDomainControllersRequestSchema,
  DomainControllerLimitExceededExceptionSchema,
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

export const xAmzTargetDirectoryService20150416UpdateNumberOfDomainControllersHandler =
  new Hono().post(
    '/#X-Amz-Target=DirectoryService_20150416.UpdateNumberOfDomainControllers',
    describeRoute({
      operationId: 'UpdateNumberOfDomainControllers',
      description:
        'Adds or removes domain controllers to or from the directory. Based on the difference between current value and new value (provided through this API call), domain controllers will be added or removed. It may take up to 45 minutes for any new domain controllers to become fully active once the requested number of domain controllers is updated. During this time, you cannot make another update request.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateNumberOfDomainControllersResultSchema)),
            },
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
          description: 'DirectoryUnavailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DirectoryUnavailableExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'DomainControllerLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DomainControllerLimitExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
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
          description: 'ClientException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientExceptionSchema)) },
          },
        },
        '486': {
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
          'x-amz-target': Type.Literal('DirectoryService_20150416.UpdateNumberOfDomainControllers'),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateNumberOfDomainControllersRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
