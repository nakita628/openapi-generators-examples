import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidDeploymentConfigNameExceptionSchema,
  DeploymentConfigNameRequiredExceptionSchema,
  DeleteDeploymentConfigInputSchema,
  DeploymentConfigInUseExceptionSchema,
  InvalidOperationExceptionSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006DeleteDeploymentConfigHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.DeleteDeploymentConfig',
  describeRoute({
    operationId: 'DeleteDeploymentConfig',
    description:
      '<p>Deletes a deployment configuration.</p> <note> <p>A deployment configuration cannot be deleted if it is currently in use. Predefined configurations cannot be deleted.</p> </note>',
    responses: {
      '200': { description: 'Success' },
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
        description: 'DeploymentConfigInUseException',
        content: { 'application/json': { schema: resolver(DeploymentConfigInUseExceptionSchema) } },
      },
      '483': {
        description: 'InvalidOperationException',
        content: { 'application/json': { schema: resolver(InvalidOperationExceptionSchema) } },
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
      'x-amz-target': v.literal('CodeDeploy_20141006.DeleteDeploymentConfig'),
    }),
  ),
  validator('json', DeleteDeploymentConfigInputSchema),
  (c) => { throw new Error('Not implemented') },
)
