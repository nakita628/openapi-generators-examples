import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DeploymentIdRequiredExceptionSchema,
  DeploymentDoesNotExistExceptionSchema,
  InvalidDeploymentIdExceptionSchema,
  DeploymentAlreadyCompletedExceptionSchema,
  UnsupportedActionForDeploymentTypeExceptionSchema,
  DeploymentGroupDoesNotExistExceptionSchema,
  StopDeploymentOutputSchema,
  StopDeploymentInputSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006StopDeploymentHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.StopDeployment',
  describeRoute({
    operationId: 'StopDeployment',
    description: 'Attempts to stop an ongoing deployment.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StopDeploymentOutputSchema) } },
      },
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
        description: 'DeploymentGroupDoesNotExistException',
        content: {
          'application/json': { schema: resolver(DeploymentGroupDoesNotExistExceptionSchema) },
        },
      },
      '483': {
        description: 'DeploymentAlreadyCompletedException',
        content: {
          'application/json': { schema: resolver(DeploymentAlreadyCompletedExceptionSchema) },
        },
      },
      '484': {
        description: 'InvalidDeploymentIdException',
        content: { 'application/json': { schema: resolver(InvalidDeploymentIdExceptionSchema) } },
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
      'x-amz-target': v.literal('CodeDeploy_20141006.StopDeployment'),
    }),
  ),
  validator('json', StopDeploymentInputSchema),
  (c) => { throw new Error('Not implemented') },
)
