import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
            schema: resolver(Schema.toStandardSchemaV1(CreateDeploymentConfigOutputSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidDeploymentConfigNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidDeploymentConfigNameExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'DeploymentConfigNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DeploymentConfigNameRequiredExceptionSchema),
            ),
          },
        },
      },
      '482': {
        description: 'DeploymentConfigAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DeploymentConfigAlreadyExistsExceptionSchema),
            ),
          },
        },
      },
      '483': {
        description: 'InvalidMinimumHealthyHostValueException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(InvalidMinimumHealthyHostValueExceptionSchema),
            ),
          },
        },
      },
      '484': {
        description: 'DeploymentConfigLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DeploymentConfigLimitExceededExceptionSchema),
            ),
          },
        },
      },
      '485': {
        description: 'InvalidComputePlatformException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidComputePlatformExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidTrafficRoutingConfigurationException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(InvalidTrafficRoutingConfigurationExceptionSchema),
            ),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('CodeDeploy_20141006.CreateDeploymentConfig'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateDeploymentConfigInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
