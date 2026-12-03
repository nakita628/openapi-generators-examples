import { Elysia } from 'elysia'
import {
  ListPipelineParametersForExecutionRequestSchema,
  ListPipelineParametersForExecutionResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ParameterSchema,
  ParameterListSchema,
  PipelineExecutionArnSchema,
  PipelineParameterNameSchema,
  ResourceNotFoundSchema,
  String1024Schema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListpipelineparametersforexecutionModel } from './model'

export const xAmzTargetSagemakerListpipelineparametersforexecution = new Elysia()
  .model({
    ListPipelineParametersForExecutionRequest: ListPipelineParametersForExecutionRequestSchema,
    ListPipelineParametersForExecutionResponse: ListPipelineParametersForExecutionResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    Parameter: ParameterSchema,
    ParameterList: ParameterListSchema,
    PipelineExecutionArn: PipelineExecutionArnSchema,
    PipelineParameterName: PipelineParameterNameSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    String1024: String1024Schema,
  })
  .post(
    '/#X-Amz-Target=SageMaker.ListPipelineParametersForExecution',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetSagemakerListpipelineparametersforexecutionModel.ListPipelineParametersForExecutionQuery,
      headers:
        XAmzTargetSagemakerListpipelineparametersforexecutionModel.ListPipelineParametersForExecutionHeaders,
      body: 'ListPipelineParametersForExecutionRequest',
      response: { 200: 'ListPipelineParametersForExecutionResponse', 480: 'ResourceNotFound' },
      detail: {
        tags: [],
        description: 'Gets a list of parameters for a pipeline execution.',
        operationId: 'ListPipelineParametersForExecution',
      },
    },
  )
