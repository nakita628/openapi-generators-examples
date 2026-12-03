import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonPersonalize.DescribeBatchSegmentJob'),
    }),
  ),
  validator('json', DescribeBatchSegmentJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
