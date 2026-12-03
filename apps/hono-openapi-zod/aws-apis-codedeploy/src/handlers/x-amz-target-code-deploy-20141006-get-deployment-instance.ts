import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInstanceNameExceptionSchema,
  DeploymentIdRequiredExceptionSchema,
  DeploymentDoesNotExistExceptionSchema,
  InstanceIdRequiredExceptionSchema,
  InvalidDeploymentIdExceptionSchema,
  InvalidComputePlatformExceptionSchema,
  InstanceDoesNotExistExceptionSchema,
  GetDeploymentInstanceOutputSchema,
  GetDeploymentInstanceInputSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006GetDeploymentInstanceHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.GetDeploymentInstance',
  describeRoute({
    deprecated: true,
    operationId: 'GetDeploymentInstance',
    description: 'Gets information about an instance as part of a deployment.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetDeploymentInstanceOutputSchema) } },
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
        description: 'InstanceIdRequiredException',
        content: { 'application/json': { schema: resolver(InstanceIdRequiredExceptionSchema) } },
      },
      '483': {
        description: 'InvalidDeploymentIdException',
        content: { 'application/json': { schema: resolver(InvalidDeploymentIdExceptionSchema) } },
      },
      '484': {
        description: 'InstanceDoesNotExistException',
        content: { 'application/json': { schema: resolver(InstanceDoesNotExistExceptionSchema) } },
      },
      '485': {
        description: 'InvalidInstanceNameException',
        content: { 'application/json': { schema: resolver(InvalidInstanceNameExceptionSchema) } },
      },
      '486': {
        description: 'InvalidComputePlatformException',
        content: {
          'application/json': { schema: resolver(InvalidComputePlatformExceptionSchema) },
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
      'x-amz-target': z.literal('CodeDeploy_20141006.GetDeploymentInstance'),
    }),
  ),
  validator('json', GetDeploymentInstanceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
