import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ResourceNotFoundSchema, DeleteMonitoringScheduleRequestSchema } from '../components'

export const xAmzTargetSageMakerDeleteMonitoringScheduleHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteMonitoringSchedule',
  describeRoute({
    operationId: 'DeleteMonitoringSchedule',
    description:
      'Deletes a monitoring schedule. Also stops the schedule had not already been stopped. This does not delete the job execution history of the monitoring schedule. ',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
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
      'x-amz-target': v.literal('SageMaker.DeleteMonitoringSchedule'),
    }),
  ),
  validator('json', DeleteMonitoringScheduleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
