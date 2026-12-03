import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  OperationTimeoutExceptionSchema,
  ListCrawlersResponseSchema,
  ListCrawlersRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueListCrawlersHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.ListCrawlers',
  describeRoute({
    operationId: 'ListCrawlers',
    description:
      '<p>Retrieves the names of all crawler resources in this Amazon Web Services account, or the resources with the specified tag. This operation allows you to see which resources are available in your account, and their names.</p> <p>This operation takes the optional <code>Tags</code> field, which you can use as a filter on the response so that tagged resources can be retrieved as a group. If you choose to use tags filtering, only resources with the tag are retrieved.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListCrawlersResponseSchema) } },
      },
      '480': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'AWSGlue.ListCrawlers'",
    }),
  ),
  validator('json', ListCrawlersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
