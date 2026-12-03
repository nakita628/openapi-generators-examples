import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSGlue.StopCrawler'),
    }),
  ),
  validator('json', StopCrawlerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
