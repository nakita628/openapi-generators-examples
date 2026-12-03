import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSGlue.StopCrawler'),
    }),
  ),
  validator('json', StopCrawlerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
