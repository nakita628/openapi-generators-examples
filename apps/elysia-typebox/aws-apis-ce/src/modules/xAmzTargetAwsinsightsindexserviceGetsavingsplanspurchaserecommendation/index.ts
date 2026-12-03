import { Elysia } from 'elysia'
import {
  AccountScopeSchema,
  CostCategoryNameSchema,
  CostCategoryValuesSchema,
  DimensionSchema,
  DimensionValuesSchema,
  ExpressionSchema,
  ExpressionsSchema,
  GenericStringSchema,
  GetSavingsPlansPurchaseRecommendationRequestSchema,
  GetSavingsPlansPurchaseRecommendationResponseSchema,
  InvalidNextTokenExceptionSchema,
  LimitExceededExceptionSchema,
  LookbackPeriodInDaysSchema,
  MatchOptionSchema,
  MatchOptionsSchema,
  NextPageTokenSchema,
  NonNegativeIntegerSchema,
  PaymentOptionSchema,
  SavingsPlansDetailsSchema,
  SavingsPlansPurchaseRecommendationSchema,
  SavingsPlansPurchaseRecommendationDetailSchema,
  SavingsPlansPurchaseRecommendationDetailListSchema,
  SavingsPlansPurchaseRecommendationMetadataSchema,
  SavingsPlansPurchaseRecommendationSummarySchema,
  SupportedSavingsPlansTypeSchema,
  TagKeySchema,
  TagValuesSchema,
  TermInYearsSchema,
  ValueSchema,
  ValuesSchema,
} from '../../components/schemas'
import { XAmzTargetAwsinsightsindexserviceGetsavingsplanspurchaserecommendationModel } from './model'

export const xAmzTargetAwsinsightsindexserviceGetsavingsplanspurchaserecommendation = new Elysia()
  .model({
    AccountScope: AccountScopeSchema,
    CostCategoryName: CostCategoryNameSchema,
    CostCategoryValues: CostCategoryValuesSchema,
    Dimension: DimensionSchema,
    DimensionValues: DimensionValuesSchema,
    Expression: ExpressionSchema,
    Expressions: ExpressionsSchema,
    GenericString: GenericStringSchema,
    GetSavingsPlansPurchaseRecommendationRequest:
      GetSavingsPlansPurchaseRecommendationRequestSchema,
    GetSavingsPlansPurchaseRecommendationResponse:
      GetSavingsPlansPurchaseRecommendationResponseSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    LookbackPeriodInDays: LookbackPeriodInDaysSchema,
    MatchOption: MatchOptionSchema,
    MatchOptions: MatchOptionsSchema,
    NextPageToken: NextPageTokenSchema,
    NonNegativeInteger: NonNegativeIntegerSchema,
    PaymentOption: PaymentOptionSchema,
    SavingsPlansDetails: SavingsPlansDetailsSchema,
    SavingsPlansPurchaseRecommendation: SavingsPlansPurchaseRecommendationSchema,
    SavingsPlansPurchaseRecommendationDetail: SavingsPlansPurchaseRecommendationDetailSchema,
    SavingsPlansPurchaseRecommendationDetailList:
      SavingsPlansPurchaseRecommendationDetailListSchema,
    SavingsPlansPurchaseRecommendationMetadata: SavingsPlansPurchaseRecommendationMetadataSchema,
    SavingsPlansPurchaseRecommendationSummary: SavingsPlansPurchaseRecommendationSummarySchema,
    SupportedSavingsPlansType: SupportedSavingsPlansTypeSchema,
    TagKey: TagKeySchema,
    TagValues: TagValuesSchema,
    TermInYears: TermInYearsSchema,
    Value: ValueSchema,
    Values: ValuesSchema,
  })
  .post(
    '/#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansPurchaseRecommendation',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsinsightsindexserviceGetsavingsplanspurchaserecommendationModel.GetSavingsPlansPurchaseRecommendationHeaders,
      body: 'GetSavingsPlansPurchaseRecommendationRequest',
      response: {
        200: 'GetSavingsPlansPurchaseRecommendationResponse',
        480: 'LimitExceededException',
        481: 'InvalidNextTokenException',
      },
      detail: {
        tags: [],
        description:
          'Retrieves the Savings Plans recommendations for your account. First use <code>StartSavingsPlansPurchaseRecommendationGeneration</code> to generate a new set of recommendations, and then use <code>GetSavingsPlansPurchaseRecommendation</code> to retrieve them.',
        operationId: 'GetSavingsPlansPurchaseRecommendation',
      },
    },
  )
