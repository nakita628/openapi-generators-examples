import { Elysia } from 'elysia'
import {
  DataQualityRulesetEvaluationRunDescriptionSchema,
  DataQualityRulesetEvaluationRunFilterSchema,
  DataQualityRulesetEvaluationRunListSchema,
  DataSourceSchema,
  DescriptionStringSchema,
  GlueTableSchema,
  GlueTableAdditionalOptionsSchema,
  HashStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  ListDataQualityRulesetEvaluationRunsRequestSchema,
  ListDataQualityRulesetEvaluationRunsResponseSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  PageSizeSchema,
  PaginationTokenSchema,
  TaskStatusTypeSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueListdataqualityrulesetevaluationrunsModel } from './model'

export const xAmzTargetAwsglueListdataqualityrulesetevaluationruns = new Elysia()
  .model({
    DataQualityRulesetEvaluationRunDescription: DataQualityRulesetEvaluationRunDescriptionSchema,
    DataQualityRulesetEvaluationRunFilter: DataQualityRulesetEvaluationRunFilterSchema,
    DataQualityRulesetEvaluationRunList: DataQualityRulesetEvaluationRunListSchema,
    DataSource: DataSourceSchema,
    DescriptionString: DescriptionStringSchema,
    GlueTable: GlueTableSchema,
    GlueTableAdditionalOptions: GlueTableAdditionalOptionsSchema,
    HashString: HashStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListDataQualityRulesetEvaluationRunsRequest: ListDataQualityRulesetEvaluationRunsRequestSchema,
    ListDataQualityRulesetEvaluationRunsResponse:
      ListDataQualityRulesetEvaluationRunsResponseSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    PageSize: PageSizeSchema,
    PaginationToken: PaginationTokenSchema,
    TaskStatusType: TaskStatusTypeSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=AWSGlue.ListDataQualityRulesetEvaluationRuns',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwsglueListdataqualityrulesetevaluationrunsModel.ListDataQualityRulesetEvaluationRunsQuery,
      headers:
        XAmzTargetAwsglueListdataqualityrulesetevaluationrunsModel.ListDataQualityRulesetEvaluationRunsHeaders,
      body: 'ListDataQualityRulesetEvaluationRunsRequest',
      response: {
        200: 'ListDataQualityRulesetEvaluationRunsResponse',
        480: 'InvalidInputException',
        481: 'OperationTimeoutException',
        482: 'InternalServiceException',
      },
      detail: {
        tags: [],
        description:
          'Lists all the runs meeting the filter criteria, where a ruleset is evaluated against a data source.',
        operationId: 'ListDataQualityRulesetEvaluationRuns',
      },
    },
  )
