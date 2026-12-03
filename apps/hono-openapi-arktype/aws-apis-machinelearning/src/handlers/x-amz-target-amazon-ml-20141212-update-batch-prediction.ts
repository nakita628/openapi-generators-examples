import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalServerExceptionSchema,
  UpdateBatchPredictionOutputSchema,
  UpdateBatchPredictionInputSchema,
} from '../components'

export const xAmzTargetAmazonMl20141212UpdateBatchPredictionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.UpdateBatchPrediction',
  describeRoute({
    operationId: 'UpdateBatchPrediction',
    description:
      '<p>Updates the <code>BatchPredictionName</code> of a <code>BatchPrediction</code>.</p> <p>You can use the <code>GetBatchPrediction</code> operation to view the contents of the updated data element.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateBatchPredictionOutputSchema) } },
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
      'x-amz-target': "'AmazonML_20141212.UpdateBatchPrediction'",
    }),
  ),
  validator('json', UpdateBatchPredictionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
