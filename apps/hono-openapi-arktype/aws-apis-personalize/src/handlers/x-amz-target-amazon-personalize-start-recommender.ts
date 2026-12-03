import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceInUseExceptionSchema,
  StartRecommenderResponseSchema,
  StartRecommenderRequestSchema,
} from '../components'

export const xAmzTargetAmazonPersonalizeStartRecommenderHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.StartRecommender',
  describeRoute({
    operationId: 'StartRecommender',
    description:
      'Starts a recommender that is INACTIVE. Starting a recommender does not create any new models, but resumes billing and automatic retraining for the recommender.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StartRecommenderResponseSchema) } },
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
      'x-amz-target': "'AmazonPersonalize.StartRecommender'",
    }),
  ),
  validator('json', StartRecommenderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
