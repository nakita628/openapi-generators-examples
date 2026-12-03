import { Elysia, t } from 'elysia'
import {
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  PipelineDeletedExceptionSchema,
  PipelineNotFoundExceptionSchema,
  SetStatusInputSchema,
  IdSchema,
  IdListSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetDatapipelineSetstatusModel } from './model'

export const xAmzTargetDatapipelineSetstatus = new Elysia()
  .model({
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    PipelineDeletedException: PipelineDeletedExceptionSchema,
    PipelineNotFoundException: PipelineNotFoundExceptionSchema,
    SetStatusInput: SetStatusInputSchema,
    Id: IdSchema,
    IdList: IdListSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=DataPipeline.SetStatus', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDatapipelineSetstatusModel.SetStatusHeaders,
    body: 'SetStatusInput',
    response: {
      200: t.Void(),
      480: 'PipelineNotFoundException',
      481: 'PipelineDeletedException',
      482: 'InternalServiceError',
      483: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        'Requests that the status of the specified physical or logical pipeline objects be updated in the specified pipeline. This update might not occur immediately, but is eventually consistent. The status that can be set depends on the type of object (for example, DataNode or Activity). You cannot perform this operation on <code>FINISHED</code> pipelines and attempting to do so returns <code>InvalidRequestException</code>.',
      operationId: 'SetStatus',
    },
  })
