import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.StartMonitoringSchedule'),
    }),
  ),
  validator('json', StartMonitoringScheduleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
