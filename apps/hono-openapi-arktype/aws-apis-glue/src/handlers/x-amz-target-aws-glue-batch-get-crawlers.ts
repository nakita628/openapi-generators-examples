import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  OperationTimeoutExceptionSchema,
  BatchGetCrawlersResponseSchema,
  BatchGetCrawlersRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueBatchGetCrawlersHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.BatchGetCrawlers',
  describeRoute({
    operationId: 'BatchGetCrawlers',
    description:
      'Returns a list of resource metadata for a given list of crawler names. After calling the <code>ListCrawlers</code> operation, you can call this operation to access the data to which you have been granted permissions. This operation supports all IAM permissions, including permission conditions that uses tags.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(BatchGetCrawlersResponseSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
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
      'x-amz-target': "'AWSGlue.BatchGetCrawlers'",
    }),
  ),
  validator('json', BatchGetCrawlersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
