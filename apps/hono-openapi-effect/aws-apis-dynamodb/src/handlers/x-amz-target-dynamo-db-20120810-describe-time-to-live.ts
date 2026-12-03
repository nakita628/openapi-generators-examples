import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  ResourceNotFoundExceptionSchema,
  DescribeTimeToLiveOutputSchema,
  DescribeTimeToLiveInputSchema,
} from '../components'

export const xAmzTargetDynamoDb20120810DescribeTimeToLiveHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DescribeTimeToLive',
  describeRoute({
    operationId: 'DescribeTimeToLive',
    description: 'Gives a description of the Time to Live (TTL) status on the specified table. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescribeTimeToLiveOutputSchema)),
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
        description: 'InternalServerError',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerErrorSchema)),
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
        'x-amz-target': Schema.Literal('DynamoDB_20120810.DescribeTimeToLive'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeTimeToLiveInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
