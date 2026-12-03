import { Elysia } from 'elysia'
import {
  DataQualityRuleRecommendationRunDescriptionSchema,
  DataQualityRuleRecommendationRunFilterSchema,
  DataQualityRuleRecommendationRunListSchema,
  DataSourceSchema,
  DescriptionStringSchema,
  GlueTableSchema,
  GlueTableAdditionalOptionsSchema,
  HashStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  ListDataQualityRuleRecommendationRunsRequestSchema,
  ListDataQualityRuleRecommendationRunsResponseSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  PageSizeSchema,
  PaginationTokenSchema,
  TaskStatusTypeSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueListdataqualityrulerecommendationrunsModel } from './model'

export const xAmzTargetAwsglueListdataqualityrulerecommendationruns = new Elysia()
  .model({
    DataQualityRuleRecommendationRunDescription: DataQualityRuleRecommendationRunDescriptionSchema,
    DataQualityRuleRecommendationRunFilter: DataQualityRuleRecommendationRunFilterSchema,
    DataQualityRuleRecommendationRunList: DataQualityRuleRecommendationRunListSchema,
    DataSource: DataSourceSchema,
    DescriptionString: DescriptionStringSchema,
    GlueTable: GlueTableSchema,
    GlueTableAdditionalOptions: GlueTableAdditionalOptionsSchema,
    HashString: HashStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListDataQualityRuleRecommendationRunsRequest:
      ListDataQualityRuleRecommendationRunsRequestSchema,
    ListDataQualityRuleRecommendationRunsResponse:
      ListDataQualityRuleRecommendationRunsResponseSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    PageSize: PageSizeSchema,
    PaginationToken: PaginationTokenSchema,
    TaskStatusType: TaskStatusTypeSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=AWSGlue.ListDataQualityRuleRecommendationRuns',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwsglueListdataqualityrulerecommendationrunsModel.ListDataQualityRuleRecommendationRunsQuery,
      headers:
        XAmzTargetAwsglueListdataqualityrulerecommendationrunsModel.ListDataQualityRuleRecommendationRunsHeaders,
      body: 'ListDataQualityRuleRecommendationRunsRequest',
      response: {
        200: 'ListDataQualityRuleRecommendationRunsResponse',
        480: 'InvalidInputException',
        481: 'OperationTimeoutException',
        482: 'InternalServiceException',
      },
      detail: {
        tags: [],
        description: 'Lists the recommendation runs meeting the filter criteria.',
        operationId: 'ListDataQualityRuleRecommendationRuns',
      },
    },
  )
