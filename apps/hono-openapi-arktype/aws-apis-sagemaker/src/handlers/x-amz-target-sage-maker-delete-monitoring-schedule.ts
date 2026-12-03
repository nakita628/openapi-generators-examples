import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.DeleteMonitoringSchedule'",
    }),
  ),
  validator('json', DeleteMonitoringScheduleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
