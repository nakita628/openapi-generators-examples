import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalServerExceptionSchema,
  GetBatchPredictionOutputSchema,
  GetBatchPredictionInputSchema,
} from '../components'

export const xAmzTargetAmazonMl20141212GetBatchPredictionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.GetBatchPrediction',
  describeRoute({
    operationId: 'GetBatchPrediction',
    description:
      'Returns a <code>BatchPrediction</code> that includes detailed metadata, status, and data file information for a <code>Batch Prediction</code> request.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetBatchPredictionOutputSchema) } },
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
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
      'x-amz-target': "'AmazonML_20141212.GetBatchPrediction'",
    }),
  ),
  validator('json', GetBatchPredictionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
