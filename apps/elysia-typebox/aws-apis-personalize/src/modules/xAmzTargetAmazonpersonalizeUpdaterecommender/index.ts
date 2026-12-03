import { Elysia } from 'elysia'
import {
  ArnSchema,
  HyperParametersSchema,
  InvalidInputExceptionSchema,
  ParameterValueSchema,
  RecommenderConfigSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TransactionsPerSecondSchema,
  UpdateRecommenderRequestSchema,
  UpdateRecommenderResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeUpdaterecommenderModel } from './model'

export const xAmzTargetAmazonpersonalizeUpdaterecommender = new Elysia()
  .model({
    Arn: ArnSchema,
    HyperParameters: HyperParametersSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ParameterValue: ParameterValueSchema,
    RecommenderConfig: RecommenderConfigSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TransactionsPerSecond: TransactionsPerSecondSchema,
    UpdateRecommenderRequest: UpdateRecommenderRequestSchema,
    UpdateRecommenderResponse: UpdateRecommenderResponseSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.UpdateRecommender', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonpersonalizeUpdaterecommenderModel.UpdateRecommenderHeaders,
    body: 'UpdateRecommenderRequest',
    response: {
      200: 'UpdateRecommenderResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description: 'Updates the recommender to modify the recommender configuration.',
      operationId: 'UpdateRecommender',
    },
  })
