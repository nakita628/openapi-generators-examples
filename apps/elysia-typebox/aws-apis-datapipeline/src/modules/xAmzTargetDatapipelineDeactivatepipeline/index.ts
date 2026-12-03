import { Elysia } from 'elysia'
import {
  DeactivatePipelineInputSchema,
  DeactivatePipelineOutputSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  PipelineDeletedExceptionSchema,
  PipelineNotFoundExceptionSchema,
  CancelActiveSchema,
  IdSchema,
} from '../../components/schemas'
import { XAmzTargetDatapipelineDeactivatepipelineModel } from './model'

export const xAmzTargetDatapipelineDeactivatepipeline = new Elysia()
  .model({
    DeactivatePipelineInput: DeactivatePipelineInputSchema,
    DeactivatePipelineOutput: DeactivatePipelineOutputSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    PipelineDeletedException: PipelineDeletedExceptionSchema,
    PipelineNotFoundException: PipelineNotFoundExceptionSchema,
    CancelActive: CancelActiveSchema,
    Id: IdSchema,
  })
  .post('/#X-Amz-Target=DataPipeline.DeactivatePipeline', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDatapipelineDeactivatepipelineModel.DeactivatePipelineHeaders,
    body: 'DeactivatePipelineInput',
    response: {
      200: 'DeactivatePipelineOutput',
      480: 'PipelineNotFoundException',
      481: 'PipelineDeletedException',
      482: 'InternalServiceError',
      483: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deactivates the specified running pipeline. The pipeline is set to the <code>DEACTIVATING</code> state until the deactivation process completes.</p> <p>To resume a deactivated pipeline, use <a>ActivatePipeline</a>. By default, the pipeline resumes from the last completed execution. Optionally, you can specify the date and time to resume the pipeline.</p>',
      operationId: 'DeactivatePipeline',
    },
  })
