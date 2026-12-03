import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidPaginationTokenSchema,
  UnsupportedLocaleSchema,
  DescribeEventTypesResponseSchema,
  DescribeEventTypesRequestSchema,
} from '../components'

export const xAmzTargetAwsHealth20160804DescribeEventTypesHandler = new Hono().post(
  '/#X-Amz-Target=AWSHealth_20160804.DescribeEventTypes',
  describeRoute({
    operationId: 'DescribeEventTypes',
    description:
      '<p>Returns the event types that meet the specified filter criteria. You can use this API operation to find information about the Health event, such as the category, Amazon Web Services service, and event code. The metadata for each event appears in the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_EventType.html">EventType</a> object. </p> <p>If you don\'t specify a filter criteria, the API operation returns all event types, in no particular order. </p> <note> <p>This API operation uses pagination. Specify the <code>nextToken</code> parameter in the next request to return more results.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeEventTypesResponseSchema) } },
      },
      '480': {
        description: 'InvalidPaginationToken',
        content: { 'application/json': { schema: resolver(InvalidPaginationTokenSchema) } },
      },
      '481': {
        description: 'UnsupportedLocale',
        content: { 'application/json': { schema: resolver(UnsupportedLocaleSchema) } },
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
      'x-amz-target': v.literal('AWSHealth_20160804.DescribeEventTypes'),
    }),
  ),
  validator('json', DescribeEventTypesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
