import { Elysia } from 'elysia'
import {
  AccessDeniedFaultSchema,
  DescribeRecommendationLimitationsRequestSchema,
  DescribeRecommendationLimitationsResponseSchema,
  FilterSchema,
  FilterListSchema,
  FilterValueListSchema,
  IntegerOptionalSchema,
  InvalidResourceStateFaultSchema,
  LimitationSchema,
  LimitationListSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DescriberecommendationlimitationsModel } from './model'

export const xAmzTargetAmazondmsv20160101Describerecommendationlimitations = new Elysia()
  .model({
    AccessDeniedFault: AccessDeniedFaultSchema,
    DescribeRecommendationLimitationsRequest: DescribeRecommendationLimitationsRequestSchema,
    DescribeRecommendationLimitationsResponse: DescribeRecommendationLimitationsResponseSchema,
    Filter: FilterSchema,
    FilterList: FilterListSchema,
    FilterValueList: FilterValueListSchema,
    IntegerOptional: IntegerOptionalSchema,
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    Limitation: LimitationSchema,
    LimitationList: LimitationListSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendationLimitations',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazondmsv20160101DescriberecommendationlimitationsModel.DescribeRecommendationLimitationsQuery,
      headers:
        XAmzTargetAmazondmsv20160101DescriberecommendationlimitationsModel.DescribeRecommendationLimitationsHeaders,
      body: 'DescribeRecommendationLimitationsRequest',
      response: {
        200: 'DescribeRecommendationLimitationsResponse',
        480: 'InvalidResourceStateFault',
        481: 'AccessDeniedFault',
      },
      detail: {
        tags: [],
        description:
          'Returns a paginated list of limitations for recommendations of target Amazon Web Services engines.',
        operationId: 'DescribeRecommendationLimitations',
      },
    },
  )
