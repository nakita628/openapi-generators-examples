import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DeploymentIdRequiredExceptionSchema,
  DeploymentDoesNotExistExceptionSchema,
  InvalidDeploymentIdExceptionSchema,
  DeploymentNotStartedExceptionSchema,
  InvalidNextTokenExceptionSchema,
  InvalidInstanceStatusExceptionSchema,
  InvalidInstanceTypeExceptionSchema,
  InvalidDeploymentInstanceTypeExceptionSchema,
  ListDeploymentTargetsOutputSchema,
  ListDeploymentTargetsInputSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006ListDeploymentTargetsHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.ListDeploymentTargets',
  describeRoute({
    operationId: 'ListDeploymentTargets',
    description: ' Returns an array of target IDs that are associated a deployment. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListDeploymentTargetsOutputSchema) } },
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
        description: 'DeploymentNotStartedException',
        content: { 'application/json': { schema: resolver(DeploymentNotStartedExceptionSchema) } },
      },
      '483': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
      '484': {
        description: 'InvalidDeploymentIdException',
        content: { 'application/json': { schema: resolver(InvalidDeploymentIdExceptionSchema) } },
      },
      '485': {
        description: 'InvalidInstanceStatusException',
        content: { 'application/json': { schema: resolver(InvalidInstanceStatusExceptionSchema) } },
      },
      '486': {
        description: 'InvalidInstanceTypeException',
        content: { 'application/json': { schema: resolver(InvalidInstanceTypeExceptionSchema) } },
      },
      '487': {
        description: 'InvalidDeploymentInstanceTypeException',
        content: {
          'application/json': { schema: resolver(InvalidDeploymentInstanceTypeExceptionSchema) },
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
      'x-amz-target': z.literal('CodeDeploy_20141006.ListDeploymentTargets'),
    }),
  ),
  validator('json', ListDeploymentTargetsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
