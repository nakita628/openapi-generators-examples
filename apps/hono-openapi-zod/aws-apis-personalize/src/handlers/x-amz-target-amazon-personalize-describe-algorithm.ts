import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeAlgorithmResponseSchema,
  DescribeAlgorithmRequestSchema,
} from '../components'

export const xAmzTargetAmazonPersonalizeDescribeAlgorithmHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeAlgorithm',
  describeRoute({
    operationId: 'DescribeAlgorithm',
    description: 'Describes the given algorithm.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeAlgorithmResponseSchema) } },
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
      'x-amz-target': z.literal('AmazonPersonalize.DescribeAlgorithm'),
    }),
  ),
  validator('json', DescribeAlgorithmRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
