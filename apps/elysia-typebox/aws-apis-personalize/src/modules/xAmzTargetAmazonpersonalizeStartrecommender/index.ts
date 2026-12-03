import { Elysia } from 'elysia'
import {
  ArnSchema,
  InvalidInputExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StartRecommenderRequestSchema,
  StartRecommenderResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeStartrecommenderModel } from './model'

export const xAmzTargetAmazonpersonalizeStartrecommender = new Elysia()
  .model({
    Arn: ArnSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StartRecommenderRequest: StartRecommenderRequestSchema,
    StartRecommenderResponse: StartRecommenderResponseSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.StartRecommender', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonpersonalizeStartrecommenderModel.StartRecommenderHeaders,
    body: 'StartRecommenderRequest',
    response: {
      200: 'StartRecommenderResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        'Starts a recommender that is INACTIVE. Starting a recommender does not create any new models, but resumes billing and automatic retraining for the recommender.',
      operationId: 'StartRecommender',
    },
  })
