import { Elysia } from 'elysia'
import {
  InvalidNextTokenExceptionSchema,
  ListPipelinesInputSchema,
  ListPipelinesOutputSchema,
  MaxPipelinesSchema,
  NextTokenSchema,
  PipelineListSchema,
  PipelineNameSchema,
  PipelineSummarySchema,
  PipelineVersionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodepipeline20150709ListpipelinesModel } from './model'

export const xAmzTargetCodepipeline20150709Listpipelines = new Elysia()
  .model({
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListPipelinesInput: ListPipelinesInputSchema,
    ListPipelinesOutput: ListPipelinesOutputSchema,
    MaxPipelines: MaxPipelinesSchema,
    NextToken: NextTokenSchema,
    PipelineList: PipelineListSchema,
    PipelineName: PipelineNameSchema,
    PipelineSummary: PipelineSummarySchema,
    PipelineVersion: PipelineVersionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=CodePipeline_20150709.ListPipelines', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetCodepipeline20150709ListpipelinesModel.ListPipelinesQuery,
    headers: XAmzTargetCodepipeline20150709ListpipelinesModel.ListPipelinesHeaders,
    body: 'ListPipelinesInput',
    response: {
      200: 'ListPipelinesOutput',
      480: 'ValidationException',
      481: 'InvalidNextTokenException',
    },
    detail: {
      tags: [],
      description: 'Gets a summary of all of the pipelines associated with your account.',
      operationId: 'ListPipelines',
    },
  })
