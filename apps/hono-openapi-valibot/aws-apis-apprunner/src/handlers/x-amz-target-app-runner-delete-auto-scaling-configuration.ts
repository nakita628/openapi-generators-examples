import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AppRunner.DeleteAutoScalingConfiguration'),
    }),
  ),
  validator('json', DeleteAutoScalingConfigurationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
