import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EntityNotFoundExceptionSchema,
  OperationTimeoutExceptionSchema,
  GetCrawlerResponseSchema,
  GetCrawlerRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueGetCrawlerHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetCrawler',
  describeRoute({
    operationId: 'GetCrawler',
    description: 'Retrieves metadata for a specified crawler.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetCrawlerResponseSchema) } },
      },
      '480': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSGlue.GetCrawler'",
    }),
  ),
  validator('json', GetCrawlerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
