import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ListMonitoringExecutionsResponseSchema,
  ListMonitoringExecutionsRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListMonitoringExecutionsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListMonitoringExecutions',
  describeRoute({
    operationId: 'ListMonitoringExecutions',
    description: 'Returns list of all monitoring job executions.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListMonitoringExecutionsResponseSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        MaxResults: Schema.optionalKey(Schema.String),
        NextToken: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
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
        'x-amz-target': Schema.Literal('SageMaker.ListMonitoringExecutions'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListMonitoringExecutionsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
