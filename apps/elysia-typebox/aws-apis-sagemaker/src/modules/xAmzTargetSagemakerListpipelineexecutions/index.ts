import { Elysia } from 'elysia'
import {
  ListPipelineExecutionsRequestSchema,
  ListPipelineExecutionsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  PipelineExecutionArnSchema,
  PipelineExecutionDescriptionSchema,
  PipelineExecutionNameSchema,
  PipelineExecutionStatusSchema,
  PipelineExecutionSummarySchema,
  PipelineExecutionSummaryListSchema,
  PipelineNameOrArnSchema,
  ResourceNotFoundSchema,
  SortOrderSchema,
  SortPipelineExecutionsBySchema,
  String3072Schema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListpipelineexecutionsModel } from './model'

export const xAmzTargetSagemakerListpipelineexecutions = new Elysia()
  .model({
    ListPipelineExecutionsRequest: ListPipelineExecutionsRequestSchema,
    ListPipelineExecutionsResponse: ListPipelineExecutionsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    PipelineExecutionArn: PipelineExecutionArnSchema,
    PipelineExecutionDescription: PipelineExecutionDescriptionSchema,
    PipelineExecutionName: PipelineExecutionNameSchema,
    PipelineExecutionStatus: PipelineExecutionStatusSchema,
    PipelineExecutionSummary: PipelineExecutionSummarySchema,
    PipelineExecutionSummaryList: PipelineExecutionSummaryListSchema,
    PipelineNameOrArn: PipelineNameOrArnSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    SortOrder: SortOrderSchema,
    SortPipelineExecutionsBy: SortPipelineExecutionsBySchema,
    String3072: String3072Schema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListPipelineExecutions', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListpipelineexecutionsModel.ListPipelineExecutionsQuery,
    headers: XAmzTargetSagemakerListpipelineexecutionsModel.ListPipelineExecutionsHeaders,
    body: 'ListPipelineExecutionsRequest',
    response: { 200: 'ListPipelineExecutionsResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: 'Gets a list of the pipeline executions.',
      operationId: 'ListPipelineExecutions',
    },
  })
