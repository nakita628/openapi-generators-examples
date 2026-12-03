import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('CodeDeploy_20141006.SkipWaitTimeForInstanceTermination'),
      }),
    ),
    validator('json', SkipWaitTimeForInstanceTerminationInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
