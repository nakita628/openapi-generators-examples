import { Elysia, t } from 'elysia'
import {
  DeletePipelineInputSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  PipelineNotFoundExceptionSchema,
  IdSchema,
} from '../../components/schemas'
import { XAmzTargetDatapipelineDeletepipelineModel } from './model'

export const xAmzTargetDatapipelineDeletepipeline = new Elysia()
  .model({
    DeletePipelineInput: DeletePipelineInputSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    PipelineNotFoundException: PipelineNotFoundExceptionSchema,
    Id: IdSchema,
  })
  .post('/#X-Amz-Target=DataPipeline.DeletePipeline', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDatapipelineDeletepipelineModel.DeletePipelineHeaders,
    body: 'DeletePipelineInput',
    response: {
      200: t.Void(),
      480: 'PipelineNotFoundException',
      481: 'InternalServiceError',
      482: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a pipeline, its pipeline definition, and its run history. AWS Data Pipeline attempts to cancel instances associated with the pipeline that are currently being processed by task runners.</p> <p>Deleting a pipeline cannot be undone. You cannot query or restore a deleted pipeline. To temporarily pause a pipeline instead of deleting it, call <a>SetStatus</a> with the status set to <code>PAUSE</code> on individual components. Components that are paused by <a>SetStatus</a> can be resumed.</p>',
      operationId: 'DeletePipeline',
    },
  })
