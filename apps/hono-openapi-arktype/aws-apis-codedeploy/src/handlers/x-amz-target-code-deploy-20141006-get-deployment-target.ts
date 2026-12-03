import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInstanceNameExceptionSchema,
  DeploymentIdRequiredExceptionSchema,
  DeploymentDoesNotExistExceptionSchema,
  InvalidDeploymentIdExceptionSchema,
  DeploymentNotStartedExceptionSchema,
  DeploymentTargetIdRequiredExceptionSchema,
  InvalidDeploymentTargetIdExceptionSchema,
  DeploymentTargetDoesNotExistExceptionSchema,
  GetDeploymentTargetOutputSchema,
  GetDeploymentTargetInputSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006GetDeploymentTargetHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.GetDeploymentTarget',
  describeRoute({
    operationId: 'GetDeploymentTarget',
    description: ' Returns information about a deployment target. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetDeploymentTargetOutputSchema) } },
      },
      '480': {
        description: 'InvalidDeploymentIdException',
        content: { 'application/json': { schema: resolver(InvalidDeploymentIdExceptionSchema) } },
      },
      '481': {
        description: 'DeploymentIdRequiredException',
        content: { 'application/json': { schema: resolver(DeploymentIdRequiredExceptionSchema) } },
      },
      '482': {
        description: 'DeploymentDoesNotExistException',
        content: {
          'application/json': { schema: resolver(DeploymentDoesNotExistExceptionSchema) },
        },
      },
      '483': {
        description: 'DeploymentNotStartedException',
        content: { 'application/json': { schema: resolver(DeploymentNotStartedExceptionSchema) } },
      },
      '484': {
        description: 'DeploymentTargetIdRequiredException',
        content: {
          'application/json': { schema: resolver(DeploymentTargetIdRequiredExceptionSchema) },
        },
      },
      '485': {
        description: 'InvalidDeploymentTargetIdException',
        content: {
          'application/json': { schema: resolver(InvalidDeploymentTargetIdExceptionSchema) },
        },
      },
      '486': {
        description: 'DeploymentTargetDoesNotExistException',
        content: {
          'application/json': { schema: resolver(DeploymentTargetDoesNotExistExceptionSchema) },
        },
      },
      '487': {
        description: 'InvalidInstanceNameException',
        content: { 'application/json': { schema: resolver(InvalidInstanceNameExceptionSchema) } },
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
      'x-amz-target': "'CodeDeploy_20141006.GetDeploymentTarget'",
    }),
  ),
  validator('json', GetDeploymentTargetInputSchema),
  (c) => { throw new Error('Not implemented') },
)
