import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonForecast.DescribeExplainability'",
    }),
  ),
  validator('json', DescribeExplainabilityRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
