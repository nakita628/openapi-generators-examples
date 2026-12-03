import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeBatchInferenceJobResponseSchema,
  DescribeBatchInferenceJobRequestSchema,
} from '../components'

export const xAmzTargetAmazonPersonalizeDescribeBatchInferenceJobHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeBatchInferenceJob',
  describeRoute({
    operationId: 'DescribeBatchInferenceJob',
    description:
      'Gets the properties of a batch inference job including name, Amazon Resource Name (ARN), status, input and output configurations, and the ARN of the solution version used to generate the recommendations.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeBatchInferenceJobResponseSchema) },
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonPersonalize.DescribeBatchInferenceJob'),
    }),
  ),
  validator('json', DescribeBatchInferenceJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
