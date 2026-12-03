import { Elysia } from 'elysia'
import {
  BooleanSchema,
  ConflictExceptionSchema,
  DuplicatedStopRequestExceptionSchema,
  PipelineExecutionIdSchema,
  PipelineExecutionNotStoppableExceptionSchema,
  PipelineNameSchema,
  PipelineNotFoundExceptionSchema,
  StopPipelineExecutionInputSchema,
  StopPipelineExecutionOutputSchema,
  StopPipelineExecutionReasonSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodepipeline20150709StoppipelineexecutionModel } from './model'

export const xAmzTargetCodepipeline20150709Stoppipelineexecution = new Elysia()
  .model({
    Boolean: BooleanSchema,
    ConflictException: ConflictExceptionSchema,
    DuplicatedStopRequestException: DuplicatedStopRequestExceptionSchema,
    PipelineExecutionId: PipelineExecutionIdSchema,
    PipelineExecutionNotStoppableException: PipelineExecutionNotStoppableExceptionSchema,
    PipelineName: PipelineNameSchema,
    PipelineNotFoundException: PipelineNotFoundExceptionSchema,
    StopPipelineExecutionInput: StopPipelineExecutionInputSchema,
    StopPipelineExecutionOutput: StopPipelineExecutionOutputSchema,
    StopPipelineExecutionReason: StopPipelineExecutionReasonSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=CodePipeline_20150709.StopPipelineExecution', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodepipeline20150709StoppipelineexecutionModel.StopPipelineExecutionHeaders,
    body: 'StopPipelineExecutionInput',
    response: {
      200: 'StopPipelineExecutionOutput',
      480: 'ValidationException',
      481: 'ConflictException',
      482: 'PipelineNotFoundException',
      483: 'PipelineExecutionNotStoppableException',
      484: 'DuplicatedStopRequestException',
    },
    detail: {
      tags: [],
      description:
        'Stops the specified pipeline execution. You choose to either stop the pipeline execution by completing in-progress actions without starting subsequent actions, or by abandoning in-progress actions. While completing or abandoning in-progress actions, the pipeline execution is in a <code>Stopping</code> state. After all in-progress actions are completed or abandoned, the pipeline execution is in a <code>Stopped</code> state.',
      operationId: 'StopPipelineExecution',
    },
  })
