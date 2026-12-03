import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerErrorSchema,
  ResourceNotFoundExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  KinesisStreamingDestinationOutputSchema,
  KinesisStreamingDestinationInputSchema,
} from '../components'

export const xAmzTargetDynamoDb20120810DisableKinesisStreamingDestinationHandler = new Hono().post(
  '/#X-Amz-Target=DynamoDB_20120810.DisableKinesisStreamingDestination',
  describeRoute({
    operationId: 'DisableKinesisStreamingDestination',
    description:
      'Stops replication from the DynamoDB table to the Kinesis data stream. This is done without deleting either of the resources.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(KinesisStreamingDestinationOutputSchema) },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '482': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
      },
      '483': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': v.literal('DynamoDB_20120810.DisableKinesisStreamingDestination'),
    }),
  ),
  validator('json', KinesisStreamingDestinationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
