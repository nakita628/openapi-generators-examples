import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        'x-amz-target': Schema.Literal('SageMaker.StartMonitoringSchedule'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(StartMonitoringScheduleRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
