import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundSchema,
  DescribeMonitoringScheduleResponseSchema,
  DescribeMonitoringScheduleRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeMonitoringScheduleHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeMonitoringSchedule',
  describeRoute({
    operationId: 'DescribeMonitoringSchedule',
    description: 'Describes the schedule for a monitoring job.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeMonitoringScheduleResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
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
      'x-amz-target': z.literal('SageMaker.DescribeMonitoringSchedule'),
    }),
  ),
  validator('json', DescribeMonitoringScheduleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
