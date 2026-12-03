import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidComputePlatformExceptionSchema,
  InvalidDeploymentConfigNameExceptionSchema,
  InvalidTrafficRoutingConfigurationExceptionSchema,
  CreateDeploymentConfigOutputSchema,
  CreateDeploymentConfigInputSchema,
  DeploymentConfigNameRequiredExceptionSchema,
  DeploymentConfigAlreadyExistsExceptionSchema,
  InvalidMinimumHealthyHostValueExceptionSchema,
  DeploymentConfigLimitExceededExceptionSchema,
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

export const xAmzTargetCodeDeploy20141006CreateDeploymentConfigHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.CreateDeploymentConfig',
  describeRoute({
    operationId: 'CreateDeploymentConfig',
    description: ' Creates a deployment configuration. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CreateDeploymentConfigOutputSchema)),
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
        description: 'DeploymentConfigAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeploymentConfigAlreadyExistsExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidMinimumHealthyHostValueException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidMinimumHealthyHostValueExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'DeploymentConfigLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeploymentConfigLimitExceededExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'InvalidComputePlatformException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidComputePlatformExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidTrafficRoutingConfigurationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidTrafficRoutingConfigurationExceptionSchema)),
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
        'x-amz-target': Type.Literal('CodeDeploy_20141006.CreateDeploymentConfig'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CreateDeploymentConfigInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
