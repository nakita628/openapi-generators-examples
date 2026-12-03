import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        content: { 'application/json': { schema: resolver(StopCrawlerResponseSchema) } },
      },
      '480': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'CrawlerNotRunningException',
        content: { 'application/json': { schema: resolver(CrawlerNotRunningExceptionSchema) } },
      },
      '482': {
        description: 'CrawlerStoppingException',
        content: { 'application/json': { schema: resolver(CrawlerStoppingExceptionSchema) } },
      },
      '483': {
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
      'x-amz-target': "'AWSGlue.StopCrawler'",
    }),
  ),
  validator('json', StopCrawlerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
