import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ListMonitoringSchedulesResponseSchema,
  ListMonitoringSchedulesRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListMonitoringSchedulesHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListMonitoringSchedules',
  describeRoute({
    operationId: 'ListMonitoringSchedules',
    description: 'Returns list of all monitoring schedules.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListMonitoringSchedulesResponseSchema) },
        },
      },
    },
  }),
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('SageMaker.ListMonitoringSchedules'),
    }),
  ),
  validator('json', ListMonitoringSchedulesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
