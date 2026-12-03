import { Elysia } from 'elysia'
import {
  ListPipelinesRequestSchema,
  ListPipelinesResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  PipelineArnSchema,
  PipelineDescriptionSchema,
  PipelineNameSchema,
  PipelineSummarySchema,
  PipelineSummaryListSchema,
  RoleArnSchema,
  SortOrderSchema,
  SortPipelinesBySchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListpipelinesModel } from './model'

export const xAmzTargetSagemakerListpipelines = new Elysia()
  .model({
    ListPipelinesRequest: ListPipelinesRequestSchema,
    ListPipelinesResponse: ListPipelinesResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    PipelineArn: PipelineArnSchema,
    PipelineDescription: PipelineDescriptionSchema,
    PipelineName: PipelineNameSchema,
    PipelineSummary: PipelineSummarySchema,
    PipelineSummaryList: PipelineSummaryListSchema,
    RoleArn: RoleArnSchema,
    SortOrder: SortOrderSchema,
    SortPipelinesBy: SortPipelinesBySchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListPipelines', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListpipelinesModel.ListPipelinesQuery,
    headers: XAmzTargetSagemakerListpipelinesModel.ListPipelinesHeaders,
    body: 'ListPipelinesRequest',
    response: { 200: 'ListPipelinesResponse' },
    detail: { tags: [], description: 'Gets a list of pipelines.', operationId: 'ListPipelines' },
  })
