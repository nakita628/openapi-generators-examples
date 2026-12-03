import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidInputExceptionSchema,
  AlreadyExistsExceptionSchema,
  ResourceNumberLimitExceededExceptionSchema,
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  CreateSecurityConfigurationResponseSchema,
  CreateSecurityConfigurationRequestSchema,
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

export const xAmzTargetAwsGlueCreateSecurityConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CreateSecurityConfiguration',
  describeRoute({
    operationId: 'CreateSecurityConfiguration',
    description:
      'Creates a new security configuration. A security configuration is a set of security properties that can be used by Glue. You can use a security configuration to encrypt data at rest. For information about using security configurations in Glue, see <a href="https://docs.aws.amazon.com/glue/latest/dg/encryption-security-configuration.html">Encrypting Data Written by Crawlers, Jobs, and Development Endpoints</a>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CreateSecurityConfigurationResponseSchema)),
          },
        },
      },
      '480': {
        description: 'AlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AlreadyExistsExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidInputException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidInputExceptionSchema)) },
        },
      },
      '482': {
        description: 'InternalServiceException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServiceExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'OperationTimeoutException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(OperationTimeoutExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'ResourceNumberLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNumberLimitExceededExceptionSchema)),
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
        'x-amz-target': Type.Literal('AWSGlue.CreateSecurityConfiguration'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CreateSecurityConfigurationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
