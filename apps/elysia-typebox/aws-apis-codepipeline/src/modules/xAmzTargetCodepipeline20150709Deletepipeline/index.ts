import { Elysia, t } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  DeletePipelineInputSchema,
  PipelineNameSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodepipeline20150709DeletepipelineModel } from './model'

export const xAmzTargetCodepipeline20150709Deletepipeline = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeletePipelineInput: DeletePipelineInputSchema,
    PipelineName: PipelineNameSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=CodePipeline_20150709.DeletePipeline', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodepipeline20150709DeletepipelineModel.DeletePipelineHeaders,
    body: 'DeletePipelineInput',
    response: { 200: t.Void(), 480: 'ValidationException', 481: 'ConcurrentModificationException' },
    detail: {
      tags: [],
      description: 'Deletes the specified pipeline.',
      operationId: 'DeletePipeline',
    },
  })
