import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ListTagsForDeliveryStreamOutputSchema,
  ListTagsForDeliveryStreamInputSchema,
} from '../components'

export const xAmzTargetFirehose20150804ListTagsForDeliveryStreamHandler = new Hono().post(
  '/#X-Amz-Target=Firehose_20150804.ListTagsForDeliveryStream',
  describeRoute({
    operationId: 'ListTagsForDeliveryStream',
    description:
      'Lists the tags for the specified delivery stream. This operation has a limit of five transactions per second per account. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListTagsForDeliveryStreamOutputSchema) },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidArgumentException',
        content: { 'application/json': { schema: resolver(InvalidArgumentExceptionSchema) } },
      },
      '482': {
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
      'x-amz-target': "'Firehose_20150804.ListTagsForDeliveryStream'",
    }),
  ),
  validator('json', ListTagsForDeliveryStreamInputSchema),
  (c) => { throw new Error('Not implemented') },
)
