import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceInUseExceptionSchema,
  StopRecommenderResponseSchema,
  StopRecommenderRequestSchema,
} from '../components'

export const xAmzTargetAmazonPersonalizeStopRecommenderHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.StopRecommender',
  describeRoute({
    operationId: 'StopRecommender',
    description:
      'Stops a recommender that is ACTIVE. Stopping a recommender halts billing and automatic retraining for the recommender.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StopRecommenderResponseSchema) } },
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonPersonalize.StopRecommender'",
    }),
  ),
  validator('json', StopRecommenderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
