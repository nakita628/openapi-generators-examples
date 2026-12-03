import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidParameterValueExceptionSchema,
  DeleteRemediationConfigurationResponseSchema,
  DeleteRemediationConfigurationRequestSchema,
  NoSuchRemediationConfigurationExceptionSchema,
  RemediationInProgressExceptionSchema,
  InsufficientPermissionsExceptionSchema,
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

export const xAmzTargetStarlingDoveServiceDeleteRemediationConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteRemediationConfiguration',
  describeRoute({
    operationId: 'DeleteRemediationConfiguration',
    description: 'Deletes the remediation configuration.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeleteRemediationConfigurationResponseSchema)),
          },
        },
      },
      '480': {
        description: 'NoSuchRemediationConfigurationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(NoSuchRemediationConfigurationExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'RemediationInProgressException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RemediationInProgressExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InsufficientPermissionsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InsufficientPermissionsExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidParameterValueException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidParameterValueExceptionSchema)),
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
        'x-amz-target': Type.Literal('StarlingDoveService.DeleteRemediationConfiguration'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(DeleteRemediationConfigurationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
