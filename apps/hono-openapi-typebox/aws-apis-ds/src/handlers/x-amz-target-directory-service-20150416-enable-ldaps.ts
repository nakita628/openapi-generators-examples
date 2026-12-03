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
  InvalidLDAPSStatusExceptionSchema,
  NoAvailableCertificateExceptionSchema,
  EnableLDAPSResultSchema,
  EnableLDAPSRequestSchema,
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

export const xAmzTargetDirectoryService20150416EnableLdapsHandler = new Hono().post(
  '/#X-Amz-Target=DirectoryService_20150416.EnableLDAPS',
  describeRoute({
    operationId: 'EnableLDAPS',
    description: 'Activates the switch for the specific directory to always use LDAP secure calls.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(EnableLDAPSResultSchema)) },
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
        description: 'DirectoryDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DirectoryDoesNotExistExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'NoAvailableCertificateException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(NoAvailableCertificateExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidLDAPSStatusException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidLDAPSStatusExceptionSchema)),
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
        'x-amz-target': Type.Literal('DirectoryService_20150416.EnableLDAPS'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(EnableLDAPSRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
