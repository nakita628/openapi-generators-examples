import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal('CodeDeploy_20141006.SkipWaitTimeForInstanceTermination'),
      }),
    ),
    validator('json', SkipWaitTimeForInstanceTerminationInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
