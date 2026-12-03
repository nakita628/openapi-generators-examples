import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        'x-amz-target': Schema.Literal('SageMaker.DeleteMonitoringSchedule'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteMonitoringScheduleRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
