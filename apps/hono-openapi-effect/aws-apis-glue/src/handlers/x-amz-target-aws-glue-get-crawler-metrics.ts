import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  OperationTimeoutExceptionSchema,
  GetCrawlerMetricsResponseSchema,
  GetCrawlerMetricsRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueGetCrawlerMetricsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetCrawlerMetrics',
  describeRoute({
    operationId: 'GetCrawlerMetrics',
    description: 'Retrieves metrics about specified crawlers.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetCrawlerMetricsResponseSchema)),
          },
        },
      },
      '480': {
        description: 'OperationTimeoutException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OperationTimeoutExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSGlue.GetCrawlerMetrics'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetCrawlerMetricsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
