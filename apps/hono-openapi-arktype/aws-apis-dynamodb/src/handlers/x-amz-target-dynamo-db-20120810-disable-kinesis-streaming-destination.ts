import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DynamoDB_20120810.DisableKinesisStreamingDestination'",
    }),
  ),
  validator('json', KinesisStreamingDestinationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
