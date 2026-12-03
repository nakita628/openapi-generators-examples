import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DeploymentIdRequiredExceptionSchema,
  DeploymentDoesNotExistExceptionSchema,
  InvalidDeploymentIdExceptionSchema,
  DeploymentNotStartedExceptionSchema,
  DeploymentAlreadyCompletedExceptionSchema,
  UnsupportedActionForDeploymentTypeExceptionSchema,
  SkipWaitTimeForInstanceTerminationInputSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006SkipWaitTimeForInstanceTerminationHandler =
  new Hono().post(
    '/#X-Amz-Target=CodeDeploy_20141006.SkipWaitTimeForInstanceTermination',
    describeRoute({
      deprecated: true,
      operationId: 'SkipWaitTimeForInstanceTermination',
      description:
        'In a blue/green deployment, overrides any specified wait time and starts terminating instances immediately after the traffic routing is complete.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'DeploymentIdRequiredException',
          content: {
            'application/json': { schema: resolver(DeploymentIdRequiredExceptionSchema) },
          },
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
          description: 'DeploymentNotStartedException',
          content: {
            'application/json': { schema: resolver(DeploymentNotStartedExceptionSchema) },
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
        'x-amz-target': "'CodeDeploy_20141006.SkipWaitTimeForInstanceTermination'",
      }),
    ),
    validator('json', SkipWaitTimeForInstanceTerminationInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
