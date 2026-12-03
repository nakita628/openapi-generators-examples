import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  OperationTimeoutExceptionSchema,
  GetCrawlersResponseSchema,
  GetCrawlersRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueGetCrawlersHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetCrawlers',
  describeRoute({
    operationId: 'GetCrawlers',
    description: 'Retrieves metadata for all crawlers defined in the customer account.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetCrawlersResponseSchema)),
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
        'x-amz-target': Schema.Literal('AWSGlue.GetCrawlers'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetCrawlersRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
