import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('SageMaker.ListMonitoringSchedules'),
    }),
  ),
  validator('json', ListMonitoringSchedulesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
