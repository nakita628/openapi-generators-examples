import { Elysia, t } from 'elysia'
import {
  DisableStageTransitionInputSchema,
  DisabledReasonSchema,
  PipelineNameSchema,
  PipelineNotFoundExceptionSchema,
  StageNameSchema,
  StageNotFoundExceptionSchema,
  StageTransitionTypeSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodepipeline20150709DisablestagetransitionModel } from './model'

export const xAmzTargetCodepipeline20150709Disablestagetransition = new Elysia()
  .model({
    DisableStageTransitionInput: DisableStageTransitionInputSchema,
    DisabledReason: DisabledReasonSchema,
    PipelineName: PipelineNameSchema,
    PipelineNotFoundException: PipelineNotFoundExceptionSchema,
    StageName: StageNameSchema,
    StageNotFoundException: StageNotFoundExceptionSchema,
    StageTransitionType: StageTransitionTypeSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=CodePipeline_20150709.DisableStageTransition', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetCodepipeline20150709DisablestagetransitionModel.DisableStageTransitionHeaders,
    body: 'DisableStageTransitionInput',
    response: {
      200: t.Void(),
      480: 'ValidationException',
      481: 'PipelineNotFoundException',
      482: 'StageNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Prevents artifacts in a pipeline from transitioning to the next stage in the pipeline.',
      operationId: 'DisableStageTransition',
    },
  })
