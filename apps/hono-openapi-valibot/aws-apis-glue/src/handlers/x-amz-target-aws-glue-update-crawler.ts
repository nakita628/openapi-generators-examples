import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSGlue.UpdateCrawler'),
    }),
  ),
  validator('json', UpdateCrawlerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
