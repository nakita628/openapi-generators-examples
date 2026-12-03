import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
        content: { 'application/json': { schema: resolver(UpdateCrawlerResponseSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'VersionMismatchException',
        content: { 'application/json': { schema: resolver(VersionMismatchExceptionSchema) } },
      },
      '482': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'CrawlerRunningException',
        content: { 'application/json': { schema: resolver(CrawlerRunningExceptionSchema) } },
      },
      '484': {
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
      'x-amz-target': z.literal('AWSGlue.UpdateCrawler'),
    }),
  ),
  validator('json', UpdateCrawlerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
