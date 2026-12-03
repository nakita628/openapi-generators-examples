import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DeploymentIdRequiredExceptionSchema,
  DeploymentDoesNotExistExceptionSchema,
  InvalidDeploymentIdExceptionSchema,
  ContinueDeploymentInputSchema,
  DeploymentAlreadyCompletedExceptionSchema,
  DeploymentIsNotInReadyStateExceptionSchema,
  UnsupportedActionForDeploymentTypeExceptionSchema,
  InvalidDeploymentWaitTypeExceptionSchema,
  InvalidDeploymentStatusExceptionSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006ContinueDeploymentHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.ContinueDeployment',
  describeRoute({
    operationId: 'ContinueDeployment',
    description:
      'For a blue/green deployment, starts the process of rerouting traffic from instances in the original environment to instances in the replacement environment without waiting for a specified wait time to elapse. (Traffic rerouting, which is achieved by registering instances in the replacement environment with the load balancer, can start as soon as all instances have a status of Ready.) ',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'DeploymentIdRequiredException',
        content: { 'application/json': { schema: resolver(DeploymentIdRequiredExceptionSchema) } },
      },
      '481': {
        description: 'DeploymentDoesNotExistException',
        content: {
          'application/json': { schema: resolver(DeploymentDoesNotExistExceptionSchema) },
        },
      },
      '482': {
        description: 'DeploymentAlreadyCompletedException',
        content: {
          'application/json': { schema: resolver(DeploymentAlreadyCompletedExceptionSchema) },
        },
      },
      '483': {
        description: 'InvalidDeploymentIdException',
        content: { 'application/json': { schema: resolver(InvalidDeploymentIdExceptionSchema) } },
      },
      '484': {
        description: 'DeploymentIsNotInReadyStateException',
        content: {
          'application/json': { schema: resolver(DeploymentIsNotInReadyStateExceptionSchema) },
        },
      },
      '485': {
        description: 'UnsupportedActionForDeploymentTypeException',
        content: {
          'application/json': {
            schema: resolver(UnsupportedActionForDeploymentTypeExceptionSchema),
          },
        },
      },
      '486': {
        description: 'InvalidDeploymentWaitTypeException',
        content: {
          'application/json': { schema: resolver(InvalidDeploymentWaitTypeExceptionSchema) },
        },
      },
      '487': {
        description: 'InvalidDeploymentStatusException',
        content: {
          'application/json': { schema: resolver(InvalidDeploymentStatusExceptionSchema) },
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
      'x-amz-target': "'CodeDeploy_20141006.ContinueDeployment'",
    }),
  ),
  validator('json', ContinueDeploymentInputSchema),
  (c) => { throw new Error('Not implemented') },
)
