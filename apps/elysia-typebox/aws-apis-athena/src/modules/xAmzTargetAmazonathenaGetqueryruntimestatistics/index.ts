import { Elysia } from 'elysia'
import {
  GetQueryRuntimeStatisticsInputSchema,
  GetQueryRuntimeStatisticsOutputSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  LongSchema,
  QueryExecutionIdSchema,
  QueryRuntimeStatisticsSchema,
  QueryRuntimeStatisticsRowsSchema,
  QueryRuntimeStatisticsTimelineSchema,
  QueryStageSchema,
  QueryStagePlanNodeSchema,
  QueryStagePlanNodesSchema,
  QueryStagesSchema,
  StringSchema,
  StringListSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaGetqueryruntimestatisticsModel } from './model'

export const xAmzTargetAmazonathenaGetqueryruntimestatistics = new Elysia()
  .model({
    GetQueryRuntimeStatisticsInput: GetQueryRuntimeStatisticsInputSchema,
    GetQueryRuntimeStatisticsOutput: GetQueryRuntimeStatisticsOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    Long: LongSchema,
    QueryExecutionId: QueryExecutionIdSchema,
    QueryRuntimeStatistics: QueryRuntimeStatisticsSchema,
    QueryRuntimeStatisticsRows: QueryRuntimeStatisticsRowsSchema,
    QueryRuntimeStatisticsTimeline: QueryRuntimeStatisticsTimelineSchema,
    QueryStage: QueryStageSchema,
    QueryStagePlanNode: QueryStagePlanNodeSchema,
    QueryStagePlanNodes: QueryStagePlanNodesSchema,
    QueryStages: QueryStagesSchema,
    String: StringSchema,
    StringList: StringListSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.GetQueryRuntimeStatistics', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaGetqueryruntimestatisticsModel.GetQueryRuntimeStatisticsHeaders,
    body: 'GetQueryRuntimeStatisticsInput',
    response: {
      200: 'GetQueryRuntimeStatisticsOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        'Returns query execution runtime statistics related to a single execution of a query if you have access to the workgroup in which the query ran. Query execution runtime statistics are returned only when <a>QueryExecutionStatus$State</a> is in a SUCCEEDED or FAILED state. Stage-level input and output row count and data size statistics are not shown when a query has row-level filters defined in Lake Formation.',
      operationId: 'GetQueryRuntimeStatistics',
    },
  })
