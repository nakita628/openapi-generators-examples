import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidPaginationTokenSchema,
  DescribeEventAggregatesResponseSchema,
  DescribeEventAggregatesRequestSchema,
} from '../components'

export const xAmzTargetAwsHealth20160804DescribeEventAggregatesHandler = new Hono().post(
  '/#X-Amz-Target=AWSHealth_20160804.DescribeEventAggregates',
  describeRoute({
    operationId: 'DescribeEventAggregates',
    description:
      '<p>Returns the number of events of each event type (issue, scheduled change, and account notification). If no filter is specified, the counts of all events in each category are returned.</p> <note> <p>This API operation uses pagination. Specify the <code>nextToken</code> parameter in the next request to return more results.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeEventAggregatesResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidPaginationToken',
        content: { 'application/json': { schema: resolver(InvalidPaginationTokenSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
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
      'x-amz-target': v.literal('AWSHealth_20160804.DescribeEventAggregates'),
    }),
  ),
  validator('json', DescribeEventAggregatesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
