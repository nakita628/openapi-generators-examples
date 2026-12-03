import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundSchema,
  ResourceLimitExceededSchema,
  UpdateMonitoringScheduleResponseSchema,
  UpdateMonitoringScheduleRequestSchema,
} from '../components'

export const xAmzTargetSageMakerUpdateMonitoringScheduleHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.UpdateMonitoringSchedule',
  describeRoute({
    operationId: 'UpdateMonitoringSchedule',
    description: 'Updates a previously created schedule.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateMonitoringScheduleResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceLimitExceeded',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceLimitExceededSchema)),
          },
        },
      },
      '481': {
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
        'x-amz-target': Schema.Literal('SageMaker.UpdateMonitoringSchedule'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateMonitoringScheduleRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
