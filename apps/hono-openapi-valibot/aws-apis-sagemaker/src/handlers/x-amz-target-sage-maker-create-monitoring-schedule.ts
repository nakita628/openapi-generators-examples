import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceLimitExceededSchema,
  ResourceInUseSchema,
  CreateMonitoringScheduleResponseSchema,
  CreateMonitoringScheduleRequestSchema,
} from '../components'

export const xAmzTargetSageMakerCreateMonitoringScheduleHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateMonitoringSchedule',
  describeRoute({
    operationId: 'CreateMonitoringSchedule',
    description:
      'Creates a schedule that regularly starts Amazon SageMaker Processing Jobs to monitor the data captured for an Amazon SageMaker Endpoint.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CreateMonitoringScheduleResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceLimitExceeded',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededSchema) } },
      },
      '481': {
        description: 'ResourceInUse',
        content: { 'application/json': { schema: resolver(ResourceInUseSchema) } },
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
      'x-amz-target': v.literal('SageMaker.CreateMonitoringSchedule'),
    }),
  ),
  validator('json', CreateMonitoringScheduleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
