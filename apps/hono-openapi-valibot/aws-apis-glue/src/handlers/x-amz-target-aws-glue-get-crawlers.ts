import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  OperationTimeoutExceptionSchema,
  GetCrawlersResponseSchema,
  GetCrawlersRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueGetCrawlersHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetCrawlers',
  describeRoute({
    operationId: 'GetCrawlers',
    description: 'Retrieves metadata for all crawlers defined in the customer account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetCrawlersResponseSchema) } },
      },
      '480': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('AWSGlue.GetCrawlers'),
    }),
  ),
  validator('json', GetCrawlersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
