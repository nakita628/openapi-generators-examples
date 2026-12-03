import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeEventAggregatesResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidPaginationToken',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidPaginationTokenSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        maxResults: Schema.optionalKey(Schema.String),
        nextToken: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('AWSHealth_20160804.DescribeEventAggregates'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeEventAggregatesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
