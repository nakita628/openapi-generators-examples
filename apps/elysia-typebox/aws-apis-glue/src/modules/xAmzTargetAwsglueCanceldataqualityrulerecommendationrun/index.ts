import { Elysia } from 'elysia'
import {
  CancelDataQualityRuleRecommendationRunRequestSchema,
  CancelDataQualityRuleRecommendationRunResponseSchema,
  EntityNotFoundExceptionSchema,
  HashStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  OperationTimeoutExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueCanceldataqualityrulerecommendationrunModel } from './model'

export const xAmzTargetAwsglueCanceldataqualityrulerecommendationrun = new Elysia()
  .model({
    CancelDataQualityRuleRecommendationRunRequest:
      CancelDataQualityRuleRecommendationRunRequestSchema,
    CancelDataQualityRuleRecommendationRunResponse:
      CancelDataQualityRuleRecommendationRunResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    HashString: HashStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSGlue.CancelDataQualityRuleRecommendationRun',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsglueCanceldataqualityrulerecommendationrunModel.CancelDataQualityRuleRecommendationRunHeaders,
      body: 'CancelDataQualityRuleRecommendationRunRequest',
      response: {
        200: 'CancelDataQualityRuleRecommendationRunResponse',
        480: 'EntityNotFoundException',
        481: 'InvalidInputException',
        482: 'OperationTimeoutException',
        483: 'InternalServiceException',
      },
      detail: {
        tags: [],
        description:
          'Cancels the specified recommendation run that was being used to generate rules.',
        operationId: 'CancelDataQualityRuleRecommendationRun',
      },
    },
  )
