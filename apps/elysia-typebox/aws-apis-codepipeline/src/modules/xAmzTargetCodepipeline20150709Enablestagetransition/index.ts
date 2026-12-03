import { Elysia, t } from 'elysia'
import {
  EnableStageTransitionInputSchema,
  PipelineNameSchema,
  PipelineNotFoundExceptionSchema,
  StageNameSchema,
  StageNotFoundExceptionSchema,
  StageTransitionTypeSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodepipeline20150709EnablestagetransitionModel } from './model'

export const xAmzTargetCodepipeline20150709Enablestagetransition = new Elysia()
  .model({
    EnableStageTransitionInput: EnableStageTransitionInputSchema,
    PipelineName: PipelineNameSchema,
    PipelineNotFoundException: PipelineNotFoundExceptionSchema,
    StageName: StageNameSchema,
    StageNotFoundException: StageNotFoundExceptionSchema,
    StageTransitionType: StageTransitionTypeSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=CodePipeline_20150709.EnableStageTransition', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodepipeline20150709EnablestagetransitionModel.EnableStageTransitionHeaders,
    body: 'EnableStageTransitionInput',
    response: {
      200: t.Void(),
      480: 'ValidationException',
      481: 'PipelineNotFoundException',
      482: 'StageNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Enables artifacts in a pipeline to transition to a stage in a pipeline.',
      operationId: 'EnableStageTransition',
    },
  })
