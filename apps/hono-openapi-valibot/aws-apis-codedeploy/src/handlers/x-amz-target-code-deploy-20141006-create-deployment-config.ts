import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('CodeDeploy_20141006.CreateDeploymentConfig'),
    }),
  ),
  validator('json', CreateDeploymentConfigInputSchema),
  (c) => { throw new Error('Not implemented') },
)
