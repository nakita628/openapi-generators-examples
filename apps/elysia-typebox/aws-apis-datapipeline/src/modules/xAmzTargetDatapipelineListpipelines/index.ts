import { Elysia } from 'elysia'
import {
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ListPipelinesInputSchema,
  ListPipelinesOutputSchema,
  PipelineIdNameSchema,
  BooleanSchema,
  IdSchema,
  PipelineListSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetDatapipelineListpipelinesModel } from './model'

export const xAmzTargetDatapipelineListpipelines = new Elysia()
  .model({
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListPipelinesInput: ListPipelinesInputSchema,
    ListPipelinesOutput: ListPipelinesOutputSchema,
    PipelineIdName: PipelineIdNameSchema,
    Boolean: BooleanSchema,
    Id: IdSchema,
    PipelineList: PipelineListSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=DataPipeline.ListPipelines', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetDatapipelineListpipelinesModel.ListPipelinesQuery,
    headers: XAmzTargetDatapipelineListpipelinesModel.ListPipelinesHeaders,
    body: 'ListPipelinesInput',
    response: {
      200: 'ListPipelinesOutput',
      480: 'InternalServiceError',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        'Lists the pipeline identifiers for all active pipelines that you have permission to access.',
      operationId: 'ListPipelines',
    },
  })
