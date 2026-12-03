import { Elysia } from 'elysia'
import {
  IdempotencyTokenSchema,
  MaxParallelExecutionStepsSchema,
  ParallelismConfigurationSchema,
  ParameterSchema,
  ParameterListSchema,
  PipelineExecutionArnSchema,
  PipelineExecutionDescriptionSchema,
  PipelineExecutionNameSchema,
  PipelineNameOrArnSchema,
  PipelineParameterNameSchema,
  ResourceLimitExceededSchema,
  ResourceNotFoundSchema,
  StartPipelineExecutionRequestSchema,
  StartPipelineExecutionResponseSchema,
  String1024Schema,
} from '../../components/schemas'
import { XAmzTargetSagemakerStartpipelineexecutionModel } from './model'

export const xAmzTargetSagemakerStartpipelineexecution = new Elysia()
  .model({
    IdempotencyToken: IdempotencyTokenSchema,
    MaxParallelExecutionSteps: MaxParallelExecutionStepsSchema,
    ParallelismConfiguration: ParallelismConfigurationSchema,
    Parameter: ParameterSchema,
    ParameterList: ParameterListSchema,
    PipelineExecutionArn: PipelineExecutionArnSchema,
    PipelineExecutionDescription: PipelineExecutionDescriptionSchema,
    PipelineExecutionName: PipelineExecutionNameSchema,
    PipelineNameOrArn: PipelineNameOrArnSchema,
    PipelineParameterName: PipelineParameterNameSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    StartPipelineExecutionRequest: StartPipelineExecutionRequestSchema,
    StartPipelineExecutionResponse: StartPipelineExecutionResponseSchema,
    String1024: String1024Schema,
  })
  .post('/#X-Amz-Target=SageMaker.StartPipelineExecution', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerStartpipelineexecutionModel.StartPipelineExecutionHeaders,
    body: 'StartPipelineExecutionRequest',
    response: {
      200: 'StartPipelineExecutionResponse',
      480: 'ResourceNotFound',
      481: 'ResourceLimitExceeded',
    },
    detail: {
      tags: [],
      description: 'Starts a pipeline execution.',
      operationId: 'StartPipelineExecution',
    },
  })
