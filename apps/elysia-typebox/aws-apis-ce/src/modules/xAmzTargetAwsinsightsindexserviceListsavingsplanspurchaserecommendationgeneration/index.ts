import { Elysia } from 'elysia'
import {
  GenerationStatusSchema,
  GenerationSummarySchema,
  GenerationSummaryListSchema,
  InvalidNextTokenExceptionSchema,
  LimitExceededExceptionSchema,
  ListSavingsPlansPurchaseRecommendationGenerationRequestSchema,
  ListSavingsPlansPurchaseRecommendationGenerationResponseSchema,
  NextPageTokenSchema,
  NonNegativeIntegerSchema,
  RecommendationIdSchema,
  RecommendationIdListSchema,
  ZonedDateTimeSchema,
} from '../../components/schemas'
import { XAmzTargetAwsinsightsindexserviceListsavingsplanspurchaserecommendationgenerationModel } from './model'

export const xAmzTargetAwsinsightsindexserviceListsavingsplanspurchaserecommendationgeneration =
  new Elysia()
    .model({
      GenerationStatus: GenerationStatusSchema,
      GenerationSummary: GenerationSummarySchema,
      GenerationSummaryList: GenerationSummaryListSchema,
      InvalidNextTokenException: InvalidNextTokenExceptionSchema,
      LimitExceededException: LimitExceededExceptionSchema,
      ListSavingsPlansPurchaseRecommendationGenerationRequest:
        ListSavingsPlansPurchaseRecommendationGenerationRequestSchema,
      ListSavingsPlansPurchaseRecommendationGenerationResponse:
        ListSavingsPlansPurchaseRecommendationGenerationResponseSchema,
      NextPageToken: NextPageTokenSchema,
      NonNegativeInteger: NonNegativeIntegerSchema,
      RecommendationId: RecommendationIdSchema,
      RecommendationIdList: RecommendationIdListSchema,
      ZonedDateTime: ZonedDateTimeSchema,
    })
    .post(
      '/#X-Amz-Target=AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetAwsinsightsindexserviceListsavingsplanspurchaserecommendationgenerationModel.ListSavingsPlansPurchaseRecommendationGenerationHeaders,
        body: 'ListSavingsPlansPurchaseRecommendationGenerationRequest',
        response: {
          200: 'ListSavingsPlansPurchaseRecommendationGenerationResponse',
          480: 'LimitExceededException',
          481: 'InvalidNextTokenException',
        },
        detail: {
          tags: [],
          description:
            'Retrieves a list of your historical recommendation generations within the past 30 days.',
          operationId: 'ListSavingsPlansPurchaseRecommendationGeneration',
        },
      },
    )
