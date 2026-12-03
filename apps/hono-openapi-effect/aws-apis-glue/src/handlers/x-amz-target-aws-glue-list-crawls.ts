import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidInputExceptionSchema,
  EntityNotFoundExceptionSchema,
  OperationTimeoutExceptionSchema,
  ListCrawlsResponseSchema,
  ListCrawlsRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueListCrawlsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ListCrawls',
  describeRoute({
    operationId: 'ListCrawls',
    description:
      '<p>Returns all the crawls of a specified crawler. Returns only the crawls that have occurred since the launch date of the crawler history feature, and only retains up to 12 months of crawls. Older crawls will not be returned.</p> <p>You may use this API to:</p> <ul> <li> <p>Retrive all the crawls of a specified crawler.</p> </li> <li> <p>Retrieve all the crawls of a specified crawler within a limited count.</p> </li> <li> <p>Retrieve all the crawls of a specified crawler in a specific time range.</p> </li> <li> <p>Retrieve all the crawls of a specified crawler with a particular state, crawl ID, or DPU hour value.</p> </li> </ul>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListCrawlsResponseSchema)),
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
        description: 'OperationTimeoutException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OperationTimeoutExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidInputException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidInputExceptionSchema)),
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
        'x-amz-target': Schema.Literal('AWSGlue.ListCrawls'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListCrawlsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
