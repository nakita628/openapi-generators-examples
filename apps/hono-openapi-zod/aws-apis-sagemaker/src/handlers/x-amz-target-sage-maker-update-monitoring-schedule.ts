import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundSchema,
  ResourceLimitExceededSchema,
  UpdateMonitoringScheduleResponseSchema,
  UpdateMonitoringScheduleRequestSchema,
} from '../components'

export const xAmzTargetSageMakerUpdateMonitoringScheduleHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateMonitoringSchedule',
  describeRoute({
    operationId: 'UpdateMonitoringSchedule',
    description: 'Updates a previously created schedule.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(UpdateMonitoringScheduleResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceLimitExceeded',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededSchema) } },
      },
      '481': {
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
      'x-amz-target': z.literal('SageMaker.UpdateMonitoringSchedule'),
    }),
  ),
  validator('json', UpdateMonitoringScheduleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
