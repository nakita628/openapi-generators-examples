import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  InternalServiceErrorExceptionSchema,
  DeleteAutoScalingConfigurationResponseSchema,
  DeleteAutoScalingConfigurationRequestSchema,
  ResourceNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetAppRunnerDeleteAutoScalingConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.DeleteAutoScalingConfiguration',
  describeRoute({
    operationId: 'DeleteAutoScalingConfiguration',
    description:
      "Delete an App Runner automatic scaling configuration resource. You can delete a specific revision or the latest active revision. You can't delete a configuration that's used by one or more App Runner services.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DeleteAutoScalingConfigurationResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'InternalServiceErrorException',
        content: { 'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': z.literal('AppRunner.DeleteAutoScalingConfiguration'),
    }),
  ),
  validator('json', DeleteAutoScalingConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
