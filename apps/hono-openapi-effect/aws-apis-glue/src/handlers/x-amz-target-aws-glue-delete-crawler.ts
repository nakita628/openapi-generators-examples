import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  EntityNotFoundExceptionSchema,
  OperationTimeoutExceptionSchema,
  DeleteCrawlerResponseSchema,
  DeleteCrawlerRequestSchema,
  CrawlerRunningExceptionSchema,
  SchedulerTransitioningExceptionSchema,
} from '../components'

export const xAmzTargetAwsGlueDeleteCrawlerHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeleteCrawler',
  describeRoute({
    operationId: 'DeleteCrawler',
    description:
      'Removes a specified crawler from the Glue Data Catalog, unless the crawler state is <code>RUNNING</code>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeleteCrawlerResponseSchema)),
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
        description: 'CrawlerRunningException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CrawlerRunningExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'SchedulerTransitioningException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SchedulerTransitioningExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSGlue.DeleteCrawler'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DeleteCrawlerRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
