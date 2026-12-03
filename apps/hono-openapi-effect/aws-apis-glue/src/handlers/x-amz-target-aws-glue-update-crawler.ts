import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidInputExceptionSchema,
  EntityNotFoundExceptionSchema,
  OperationTimeoutExceptionSchema,
  CrawlerRunningExceptionSchema,
  VersionMismatchExceptionSchema,
  UpdateCrawlerResponseSchema,
  UpdateCrawlerRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueUpdateCrawlerHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.UpdateCrawler',
  describeRoute({
    operationId: 'UpdateCrawler',
    description:
      'Updates a crawler. If a crawler is running, you must stop it using <code>StopCrawler</code> before updating it.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UpdateCrawlerResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidInputException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInputExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'VersionMismatchException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(VersionMismatchExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'EntityNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(EntityNotFoundExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'CrawlerRunningException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CrawlerRunningExceptionSchema)),
          },
        },
      },
      '484': {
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
        'x-amz-target': Schema.Literal('AWSGlue.UpdateCrawler'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(UpdateCrawlerRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
