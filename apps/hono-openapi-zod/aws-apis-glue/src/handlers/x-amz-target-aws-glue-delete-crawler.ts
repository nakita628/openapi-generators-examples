import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
        content: { 'application/json': { schema: resolver(DeleteCrawlerResponseSchema) } },
      },
      '480': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'CrawlerRunningException',
        content: { 'application/json': { schema: resolver(CrawlerRunningExceptionSchema) } },
      },
      '482': {
        description: 'SchedulerTransitioningException',
        content: {
          'application/json': { schema: resolver(SchedulerTransitioningExceptionSchema) },
        },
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
      'x-amz-target': z.literal('AWSGlue.DeleteCrawler'),
    }),
  ),
  validator('json', DeleteCrawlerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
