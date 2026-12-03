import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSGlue.GetCrawler'),
    }),
  ),
  validator('json', GetCrawlerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
