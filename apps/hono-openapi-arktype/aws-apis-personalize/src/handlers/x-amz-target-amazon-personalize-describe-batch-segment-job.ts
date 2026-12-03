import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeBatchSegmentJobResponseSchema,
  DescribeBatchSegmentJobRequestSchema,
} from '../components'

export const xAmzTargetAmazonPersonalizeDescribeBatchSegmentJobHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeBatchSegmentJob',
  describeRoute({
    operationId: 'DescribeBatchSegmentJob',
    description:
      'Gets the properties of a batch segment job including name, Amazon Resource Name (ARN), status, input and output configurations, and the ARN of the solution version used to generate segments.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeBatchSegmentJobResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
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
      'x-amz-target': "'AmazonPersonalize.DescribeBatchSegmentJob'",
    }),
  ),
  validator('json', DescribeBatchSegmentJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
