import { Elysia } from 'elysia'
import {
  AccessDeniedFaultSchema,
  BooleanOptionalSchema,
  DescribeRecommendationsRequestSchema,
  DescribeRecommendationsResponseSchema,
  DoubleOptionalSchema,
  FilterSchema,
  FilterListSchema,
  FilterValueListSchema,
  IntegerOptionalSchema,
  InvalidResourceStateFaultSchema,
  RdsConfigurationSchema,
  RdsRecommendationSchema,
  RdsRequirementsSchema,
  RecommendationSchema,
  RecommendationDataSchema,
  RecommendationListSchema,
  RecommendationSettingsSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DescriberecommendationsModel } from './model'

export const xAmzTargetAmazondmsv20160101Describerecommendations = new Elysia()
  .model({
    AccessDeniedFault: AccessDeniedFaultSchema,
    BooleanOptional: BooleanOptionalSchema,
    DescribeRecommendationsRequest: DescribeRecommendationsRequestSchema,
    DescribeRecommendationsResponse: DescribeRecommendationsResponseSchema,
    DoubleOptional: DoubleOptionalSchema,
    Filter: FilterSchema,
    FilterList: FilterListSchema,
    FilterValueList: FilterValueListSchema,
    IntegerOptional: IntegerOptionalSchema,
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    RdsConfiguration: RdsConfigurationSchema,
    RdsRecommendation: RdsRecommendationSchema,
    RdsRequirements: RdsRequirementsSchema,
    Recommendation: RecommendationSchema,
    RecommendationData: RecommendationDataSchema,
    RecommendationList: RecommendationListSchema,
    RecommendationSettings: RecommendationSettingsSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendations',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAmazondmsv20160101DescriberecommendationsModel.DescribeRecommendationsQuery,
      headers:
        XAmzTargetAmazondmsv20160101DescriberecommendationsModel.DescribeRecommendationsHeaders,
      body: 'DescribeRecommendationsRequest',
      response: {
        200: 'DescribeRecommendationsResponse',
        480: 'InvalidResourceStateFault',
        481: 'AccessDeniedFault',
      },
      detail: {
        tags: [],
        description:
          'Returns a paginated list of target engine recommendations for your source databases.',
        operationId: 'DescribeRecommendations',
      },
    },
  )
