import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ResourceNotFoundSchema, StopMonitoringScheduleRequestSchema } from '../components'

export const xAmzTargetSageMakerStopMonitoringScheduleHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StopMonitoringSchedule',
  describeRoute({
    operationId: 'StopMonitoringSchedule',
    description: 'Stops a previously started monitoring schedule.',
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
      'x-amz-target': "'SageMaker.StopMonitoringSchedule'",
    }),
  ),
  validator('json', StopMonitoringScheduleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
