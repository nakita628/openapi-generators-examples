import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DeploymentConfigDoesNotExistExceptionSchema,
  InvalidComputePlatformExceptionSchema,
  InvalidDeploymentConfigNameExceptionSchema,
  DeploymentConfigNameRequiredExceptionSchema,
  GetDeploymentConfigOutputSchema,
  GetDeploymentConfigInputSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006GetDeploymentConfigHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.GetDeploymentConfig',
  describeRoute({
    operationId: 'GetDeploymentConfig',
    description: 'Gets information about a deployment configuration.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetDeploymentConfigOutputSchema) } },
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
        description: 'DeploymentConfigDoesNotExistException',
        content: {
          'application/json': { schema: resolver(DeploymentConfigDoesNotExistExceptionSchema) },
        },
      },
      '483': {
        description: 'InvalidComputePlatformException',
        content: {
          'application/json': { schema: resolver(InvalidComputePlatformExceptionSchema) },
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
      'x-amz-target': v.literal('CodeDeploy_20141006.GetDeploymentConfig'),
    }),
  ),
  validator('json', GetDeploymentConfigInputSchema),
  (c) => { throw new Error('Not implemented') },
)
