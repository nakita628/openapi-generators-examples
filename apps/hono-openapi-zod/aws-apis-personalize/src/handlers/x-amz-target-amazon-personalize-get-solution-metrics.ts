import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceInUseExceptionSchema,
  GetSolutionMetricsResponseSchema,
  GetSolutionMetricsRequestSchema,
} from '../components'

export const xAmzTargetAmazonPersonalizeGetSolutionMetricsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.GetSolutionMetrics',
  describeRoute({
    operationId: 'GetSolutionMetrics',
    description: 'Gets the metrics for the specified solution version.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetSolutionMetricsResponseSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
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
      'x-amz-target': z.literal('AmazonPersonalize.GetSolutionMetrics'),
    }),
  ),
  validator('json', GetSolutionMetricsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
