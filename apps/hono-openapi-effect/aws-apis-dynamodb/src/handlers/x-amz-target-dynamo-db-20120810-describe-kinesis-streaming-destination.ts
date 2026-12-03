import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InternalServerErrorSchema,
  ResourceNotFoundExceptionSchema,
  DescribeKinesisStreamingDestinationOutputSchema,
  DescribeKinesisStreamingDestinationInputSchema,
} from '../components'

export const xAmzTargetDynamoDb20120810DescribeKinesisStreamingDestinationHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DescribeKinesisStreamingDestination',
  describeRoute({
    operationId: 'DescribeKinesisStreamingDestination',
    description: 'Returns information about the status of Kinesis streaming.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DescribeKinesisStreamingDestinationOutputSchema),
            ),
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
        'x-amz-target': Schema.Literal('DynamoDB_20120810.DescribeKinesisStreamingDestination'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeKinesisStreamingDestinationInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
