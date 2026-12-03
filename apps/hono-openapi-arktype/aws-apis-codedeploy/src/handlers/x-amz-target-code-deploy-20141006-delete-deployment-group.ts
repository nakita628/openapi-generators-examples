import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ApplicationNameRequiredExceptionSchema,
  InvalidApplicationNameExceptionSchema,
  DeploymentGroupNameRequiredExceptionSchema,
  InvalidDeploymentGroupNameExceptionSchema,
  InvalidRoleExceptionSchema,
  DeleteDeploymentGroupOutputSchema,
  DeleteDeploymentGroupInputSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006DeleteDeploymentGroupHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.DeleteDeploymentGroup',
  describeRoute({
    operationId: 'DeleteDeploymentGroup',
    description: 'Deletes a deployment group.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteDeploymentGroupOutputSchema) } },
      },
      '480': {
        description: 'ApplicationNameRequiredException',
        content: {
          'application/json': { schema: resolver(ApplicationNameRequiredExceptionSchema) },
        },
      },
      '481': {
        description: 'InvalidApplicationNameException',
        content: {
          'application/json': { schema: resolver(InvalidApplicationNameExceptionSchema) },
        },
      },
      '482': {
        description: 'DeploymentGroupNameRequiredException',
        content: {
          'application/json': { schema: resolver(DeploymentGroupNameRequiredExceptionSchema) },
        },
      },
      '483': {
        description: 'InvalidDeploymentGroupNameException',
        content: {
          'application/json': { schema: resolver(InvalidDeploymentGroupNameExceptionSchema) },
        },
      },
      '484': {
        description: 'InvalidRoleException',
        content: { 'application/json': { schema: resolver(InvalidRoleExceptionSchema) } },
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
      'x-amz-target': "'CodeDeploy_20141006.DeleteDeploymentGroup'",
    }),
  ),
  validator('json', DeleteDeploymentGroupInputSchema),
  (c) => { throw new Error('Not implemented') },
)
