import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  NotLatestPipelineExecutionExceptionSchema,
  PipelineExecutionIdSchema,
  PipelineNameSchema,
  PipelineNotFoundExceptionSchema,
  RetryStageExecutionInputSchema,
  RetryStageExecutionOutputSchema,
  StageNameSchema,
  StageNotFoundExceptionSchema,
  StageNotRetryableExceptionSchema,
  StageRetryModeSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodepipeline20150709RetrystageexecutionModel } from './model'

export const xAmzTargetCodepipeline20150709Retrystageexecution = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    NotLatestPipelineExecutionException: NotLatestPipelineExecutionExceptionSchema,
    PipelineExecutionId: PipelineExecutionIdSchema,
    PipelineName: PipelineNameSchema,
    PipelineNotFoundException: PipelineNotFoundExceptionSchema,
    RetryStageExecutionInput: RetryStageExecutionInputSchema,
    RetryStageExecutionOutput: RetryStageExecutionOutputSchema,
    StageName: StageNameSchema,
    StageNotFoundException: StageNotFoundExceptionSchema,
    StageNotRetryableException: StageNotRetryableExceptionSchema,
    StageRetryMode: StageRetryModeSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=CodePipeline_20150709.RetryStageExecution', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodepipeline20150709RetrystageexecutionModel.RetryStageExecutionHeaders,
    body: 'RetryStageExecutionInput',
    response: {
      200: 'RetryStageExecutionOutput',
      480: 'ValidationException',
      481: 'ConflictException',
      482: 'PipelineNotFoundException',
      483: 'StageNotFoundException',
      484: 'StageNotRetryableException',
      485: 'NotLatestPipelineExecutionException',
    },
    detail: {
      tags: [],
      description:
        'Resumes the pipeline execution by retrying the last failed actions in a stage. You can retry a stage immediately if any of the actions in the stage fail. When you retry, all actions that are still in progress continue working, and failed actions are triggered again.',
      operationId: 'RetryStageExecution',
    },
  })
