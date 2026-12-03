import { Elysia } from 'elysia'
import {
  MaxParallelExecutionStepsSchema,
  ParallelismConfigurationSchema,
  PipelineExecutionArnSchema,
  PipelineExecutionDescriptionSchema,
  PipelineExecutionNameSchema,
  ResourceNotFoundSchema,
  UpdatePipelineExecutionRequestSchema,
  UpdatePipelineExecutionResponseSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerUpdatepipelineexecutionModel } from './model'

export const xAmzTargetSagemakerUpdatepipelineexecution = new Elysia()
  .model({
    MaxParallelExecutionSteps: MaxParallelExecutionStepsSchema,
    ParallelismConfiguration: ParallelismConfigurationSchema,
    PipelineExecutionArn: PipelineExecutionArnSchema,
    PipelineExecutionDescription: PipelineExecutionDescriptionSchema,
    PipelineExecutionName: PipelineExecutionNameSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    UpdatePipelineExecutionRequest: UpdatePipelineExecutionRequestSchema,
    UpdatePipelineExecutionResponse: UpdatePipelineExecutionResponseSchema,
  })
  .post('/#X-Amz-Target=SageMaker.UpdatePipelineExecution', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerUpdatepipelineexecutionModel.UpdatePipelineExecutionHeaders,
    body: 'UpdatePipelineExecutionRequest',
    response: { 200: 'UpdatePipelineExecutionResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: 'Updates a pipeline execution.',
      operationId: 'UpdatePipelineExecution',
    },
  })
