import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          'application/json': { schema: resolver(DescribeKinesisStreamingDestinationOutputSchema) },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
    },
  }),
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
      'x-amz-target': v.literal('DynamoDB_20120810.DescribeKinesisStreamingDestination'),
    }),
  ),
  validator('json', DescribeKinesisStreamingDestinationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
