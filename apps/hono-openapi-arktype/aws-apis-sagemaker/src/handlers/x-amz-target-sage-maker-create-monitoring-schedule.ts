import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.CreateMonitoringSchedule'",
    }),
  ),
  validator('json', CreateMonitoringScheduleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
