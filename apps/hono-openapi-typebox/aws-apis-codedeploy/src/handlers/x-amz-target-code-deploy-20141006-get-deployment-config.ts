import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DeploymentConfigDoesNotExistExceptionSchema,
  InvalidComputePlatformExceptionSchema,
  InvalidDeploymentConfigNameExceptionSchema,
  DeploymentConfigNameRequiredExceptionSchema,
  GetDeploymentConfigOutputSchema,
  GetDeploymentConfigInputSchema,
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

export const xAmzTargetCodeDeploy20141006GetDeploymentConfigHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.GetDeploymentConfig',
  describeRoute({
    operationId: 'GetDeploymentConfig',
    description: 'Gets information about a deployment configuration.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(GetDeploymentConfigOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidDeploymentConfigNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidDeploymentConfigNameExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'DeploymentConfigNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeploymentConfigNameRequiredExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'DeploymentConfigDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeploymentConfigDoesNotExistExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidComputePlatformException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidComputePlatformExceptionSchema)),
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
        'x-amz-target': Type.Literal('CodeDeploy_20141006.GetDeploymentConfig'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(GetDeploymentConfigInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
