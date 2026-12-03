import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeAutoPredictorResponseSchema,
  DescribeAutoPredictorRequestSchema,
} from '../components'

export const xAmzTargetAmazonForecastDescribeAutoPredictorHandler = new Hono().post(
  '/#X-Amz-Target=AmazonForecast.DescribeAutoPredictor',
  describeRoute({
    operationId: 'DescribeAutoPredictor',
    description: 'Describes a predictor created using the CreateAutoPredictor operation.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeAutoPredictorResponseSchema) } },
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
      'x-amz-target': "'AmazonForecast.DescribeAutoPredictor'",
    }),
  ),
  validator('json', DescribeAutoPredictorRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
