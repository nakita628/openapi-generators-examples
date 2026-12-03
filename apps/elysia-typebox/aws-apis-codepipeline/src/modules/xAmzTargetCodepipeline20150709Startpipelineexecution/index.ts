import { Elysia } from 'elysia'
import {
  ClientRequestTokenSchema,
  ConflictExceptionSchema,
  PipelineExecutionIdSchema,
  PipelineNameSchema,
  PipelineNotFoundExceptionSchema,
  StartPipelineExecutionInputSchema,
  StartPipelineExecutionOutputSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodepipeline20150709StartpipelineexecutionModel } from './model'

export const xAmzTargetCodepipeline20150709Startpipelineexecution = new Elysia()
  .model({
    ClientRequestToken: ClientRequestTokenSchema,
    ConflictException: ConflictExceptionSchema,
    PipelineExecutionId: PipelineExecutionIdSchema,
    PipelineName: PipelineNameSchema,
    PipelineNotFoundException: PipelineNotFoundExceptionSchema,
    StartPipelineExecutionInput: StartPipelineExecutionInputSchema,
    StartPipelineExecutionOutput: StartPipelineExecutionOutputSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=CodePipeline_20150709.StartPipelineExecution', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetCodepipeline20150709StartpipelineexecutionModel.StartPipelineExecutionHeaders,
    body: 'StartPipelineExecutionInput',
    response: {
      200: 'StartPipelineExecutionOutput',
      480: 'ValidationException',
      481: 'ConflictException',
      482: 'PipelineNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Starts the specified pipeline. Specifically, it begins processing the latest commit to the source location specified as part of the pipeline.',
      operationId: 'StartPipelineExecution',
    },
  })
