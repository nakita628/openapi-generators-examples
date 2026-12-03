import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        content: { 'application/json': { schema: resolver(CreateDeploymentConfigOutputSchema) } },
      },
      '480': {
        description: 'InvalidDeploymentConfigNameException',
        content: {
          'application/json': { schema: resolver(InvalidDeploymentConfigNameExceptionSchema) },
        },
      },
      '481': {
        description: 'DeploymentConfigNameRequiredException',
        content: {
          'application/json': { schema: resolver(DeploymentConfigNameRequiredExceptionSchema) },
        },
      },
      '482': {
        description: 'DeploymentConfigAlreadyExistsException',
        content: {
          'application/json': { schema: resolver(DeploymentConfigAlreadyExistsExceptionSchema) },
        },
      },
      '483': {
        description: 'InvalidMinimumHealthyHostValueException',
        content: {
          'application/json': { schema: resolver(InvalidMinimumHealthyHostValueExceptionSchema) },
        },
      },
      '484': {
        description: 'DeploymentConfigLimitExceededException',
        content: {
          'application/json': { schema: resolver(DeploymentConfigLimitExceededExceptionSchema) },
        },
      },
      '485': {
        description: 'InvalidComputePlatformException',
        content: {
          'application/json': { schema: resolver(InvalidComputePlatformExceptionSchema) },
        },
      },
      '486': {
        description: 'InvalidTrafficRoutingConfigurationException',
        content: {
          'application/json': {
            schema: resolver(InvalidTrafficRoutingConfigurationExceptionSchema),
          },
        },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeDeploy_20141006.CreateDeploymentConfig'",
    }),
  ),
  validator('json', CreateDeploymentConfigInputSchema),
  (c) => { throw new Error('Not implemented') },
)
