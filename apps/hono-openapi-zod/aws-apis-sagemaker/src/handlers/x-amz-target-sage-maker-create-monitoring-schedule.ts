import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.CreateMonitoringSchedule'),
    }),
  ),
  validator('json', CreateMonitoringScheduleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
