import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ResourceNotFoundSchema, StartMonitoringScheduleRequestSchema } from '../components'

export const xAmzTargetSageMakerStartMonitoringScheduleHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StartMonitoringSchedule',
  describeRoute({
    operationId: 'StartMonitoringSchedule',
    description:
      '<p>Starts a previously stopped monitoring schedule.</p> <note> <p>By default, when you successfully create a new schedule, the status of a monitoring schedule is <code>scheduled</code>.</p> </note>',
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
      'x-amz-target': v.literal('SageMaker.StartMonitoringSchedule'),
    }),
  ),
  validator('json', StartMonitoringScheduleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
