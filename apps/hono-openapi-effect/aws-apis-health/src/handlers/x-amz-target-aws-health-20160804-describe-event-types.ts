import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeEventTypesResponseSchema)),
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
      '481': {
        description: 'UnsupportedLocale',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(UnsupportedLocaleSchema)),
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
        'x-amz-target': Schema.Literal('AWSHealth_20160804.DescribeEventTypes'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeEventTypesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
