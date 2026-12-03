import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('SageMaker.StopMonitoringSchedule'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(StopMonitoringScheduleRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
