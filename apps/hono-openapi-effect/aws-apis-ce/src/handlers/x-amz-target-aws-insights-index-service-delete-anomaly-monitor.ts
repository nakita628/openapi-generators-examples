import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  LimitExceededExceptionSchema,
  UnknownMonitorExceptionSchema,
  DeleteAnomalyMonitorResponseSchema,
  DeleteAnomalyMonitorRequestSchema,
} from '../components'

export const xAmzTargetAwsInsightsIndexServiceDeleteAnomalyMonitorHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalyMonitor',
  describeRoute({
    operationId: 'DeleteAnomalyMonitor',
    description: 'Deletes a cost anomaly monitor. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteAnomalyMonitorResponseSchema)),
          },
        },
      },
      '480': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'UnknownMonitorException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnknownMonitorExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSInsightsIndexService.DeleteAnomalyMonitor'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteAnomalyMonitorRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
