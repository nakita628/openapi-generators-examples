import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  IdempotencyTokenSchema,
  MaxParallelExecutionStepsSchema,
  ParallelismConfigurationSchema,
  PipelineExecutionArnSchema,
  ResourceLimitExceededSchema,
  ResourceNotFoundSchema,
  RetryPipelineExecutionRequestSchema,
  RetryPipelineExecutionResponseSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerRetrypipelineexecutionModel } from './model'

export const xAmzTargetSagemakerRetrypipelineexecution = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    IdempotencyToken: IdempotencyTokenSchema,
    MaxParallelExecutionSteps: MaxParallelExecutionStepsSchema,
    ParallelismConfiguration: ParallelismConfigurationSchema,
    PipelineExecutionArn: PipelineExecutionArnSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    RetryPipelineExecutionRequest: RetryPipelineExecutionRequestSchema,
    RetryPipelineExecutionResponse: RetryPipelineExecutionResponseSchema,
  })
  .post('/#X-Amz-Target=SageMaker.RetryPipelineExecution', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerRetrypipelineexecutionModel.RetryPipelineExecutionHeaders,
    body: 'RetryPipelineExecutionRequest',
    response: {
      200: 'RetryPipelineExecutionResponse',
      480: 'ResourceNotFound',
      481: 'ResourceLimitExceeded',
      482: 'ConflictException',
    },
    detail: {
      tags: [],
      description: 'Retry the execution of the pipeline.',
      operationId: 'RetryPipelineExecution',
    },
  })
