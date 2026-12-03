import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  EntityNotFoundExceptionSchema,
  OperationTimeoutExceptionSchema,
  StopCrawlerResponseSchema,
  StopCrawlerRequestSchema,
  CrawlerNotRunningExceptionSchema,
  CrawlerStoppingExceptionSchema,
} from '../components'

export const xAmzTargetAwsGlueStopCrawlerHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.StopCrawler',
  describeRoute({
    operationId: 'StopCrawler',
    description: 'If the specified crawler is running, stops the crawl.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StopCrawlerResponseSchema)),
          },
        },
      },
      '480': {
        description: 'EntityNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EntityNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'CrawlerNotRunningException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CrawlerNotRunningExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'CrawlerStoppingException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CrawlerStoppingExceptionSchema)),
          },
        },
      },
      '483': {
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
        'x-amz-target': Schema.Literal('AWSGlue.StopCrawler'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(StopCrawlerRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
