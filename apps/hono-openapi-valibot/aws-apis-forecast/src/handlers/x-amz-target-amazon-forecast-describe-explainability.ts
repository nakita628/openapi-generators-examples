import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeExplainabilityResponseSchema,
  DescribeExplainabilityRequestSchema,
} from '../components'

export const xAmzTargetAmazonForecastDescribeExplainabilityHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DescribeExplainability',
  describeRoute({
    operationId: 'DescribeExplainability',
    description:
      'Describes an Explainability resource created using the <a>CreateExplainability</a> operation.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeExplainabilityResponseSchema) } },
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
      'x-amz-target': v.literal('AmazonForecast.DescribeExplainability'),
    }),
  ),
  validator('json', DescribeExplainabilityRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
