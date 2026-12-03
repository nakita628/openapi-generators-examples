import { Elysia } from 'elysia'
import {
  GenerationExistsExceptionSchema,
  LimitExceededExceptionSchema,
  RecommendationIdSchema,
  ServiceQuotaExceededExceptionSchema,
  StartSavingsPlansPurchaseRecommendationGenerationRequestSchema,
  StartSavingsPlansPurchaseRecommendationGenerationResponseSchema,
  ZonedDateTimeSchema,
} from '../../components/schemas'
import { XAmzTargetAwsinsightsindexserviceStartsavingsplanspurchaserecommendationgenerationModel } from './model'

export const xAmzTargetAwsinsightsindexserviceStartsavingsplanspurchaserecommendationgeneration =
  new Elysia()
    .model({
      GenerationExistsException: GenerationExistsExceptionSchema,
      LimitExceededException: LimitExceededExceptionSchema,
      RecommendationId: RecommendationIdSchema,
      ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
      StartSavingsPlansPurchaseRecommendationGenerationRequest:
        StartSavingsPlansPurchaseRecommendationGenerationRequestSchema,
      StartSavingsPlansPurchaseRecommendationGenerationResponse:
        StartSavingsPlansPurchaseRecommendationGenerationResponseSchema,
      ZonedDateTime: ZonedDateTimeSchema,
    })
    .post(
      '/#X-Amz-Target=AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetAwsinsightsindexserviceStartsavingsplanspurchaserecommendationgenerationModel.StartSavingsPlansPurchaseRecommendationGenerationHeaders,
        body: 'StartSavingsPlansPurchaseRecommendationGenerationRequest',
        response: {
          200: 'StartSavingsPlansPurchaseRecommendationGenerationResponse',
          480: 'LimitExceededException',
          481: 'ServiceQuotaExceededException',
          482: 'GenerationExistsException',
        },
        detail: {
          tags: [],
          description:
            '<p>Requests a Savings Plans recommendation generation. This enables you to calculate a fresh set of Savings Plans recommendations that takes your latest usage data and current Savings Plans inventory into account. You can refresh Savings Plans recommendations up to three times daily for a consolidated billing family.</p> <note> <p> <code>StartSavingsPlansPurchaseRecommendationGeneration</code> has no request syntax because no input parameters are needed to support this operation.</p> </note>',
          operationId: 'StartSavingsPlansPurchaseRecommendationGeneration',
        },
      },
    )
