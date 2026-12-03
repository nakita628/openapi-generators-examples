import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundExceptionSchema,
  InternalExceptionSchema,
  OperationDisabledExceptionSchema,
  DescribePartnerEventSourceResponseSchema,
  DescribePartnerEventSourceRequestSchema,
} from '../components'

export const xAmzTargetAwsEventsDescribePartnerEventSourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.DescribePartnerEventSource',
  describeRoute({
    operationId: 'DescribePartnerEventSource',
    description:
      'An SaaS partner can use this operation to list details about a partner event source that they have created. Amazon Web Services customers do not use this operation. Instead, Amazon Web Services customers can use <a href="https://docs.aws.amazon.com/eventbridge/latest/APIReference/API_DescribeEventSource.html">DescribeEventSource</a> to see details about a partner event source that is shared with them.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribePartnerEventSourceResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InternalException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'OperationDisabledException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OperationDisabledExceptionSchema)),
          },
        },
      },
    },
  }),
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
        'x-amz-target': Schema.Literal('AWSEvents.DescribePartnerEventSource'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribePartnerEventSourceRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
