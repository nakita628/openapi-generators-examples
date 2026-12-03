import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  UntagDeliveryStreamOutputSchema,
  UntagDeliveryStreamInputSchema,
} from '../components'

export const xAmzTargetFirehose20150804UntagDeliveryStreamHandler = new Hono().post(
  '/#X-Amz-Target=Firehose_20150804.UntagDeliveryStream',
  describeRoute({
    operationId: 'UntagDeliveryStream',
    description:
      "<p>Removes tags from the specified delivery stream. Removed tags are deleted, and you can't recover them after this operation successfully completes.</p> <p>If you specify a tag that doesn't exist, the operation ignores it.</p> <p>This operation has a limit of five transactions per second per account. </p>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UntagDeliveryStreamOutputSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
      },
      '482': {
        description: 'InvalidArgumentException',
        content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
      },
      '483': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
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
      'x-amz-target': "'Firehose_20150804.UntagDeliveryStream'",
    }),
  ),
  validator('json', UntagDeliveryStreamInputSchema),
  (c) => { throw new Error('Not implemented') },
)
