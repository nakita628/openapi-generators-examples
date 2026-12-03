import { Elysia } from 'elysia'
import {
  DeletePipelineRequestSchema,
  DeletePipelineResponseSchema,
  IdempotencyTokenSchema,
  PipelineArnSchema,
  PipelineNameSchema,
  ResourceNotFoundSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeletepipelineModel } from './model'

export const xAmzTargetSagemakerDeletepipeline = new Elysia()
  .model({
    DeletePipelineRequest: DeletePipelineRequestSchema,
    DeletePipelineResponse: DeletePipelineResponseSchema,
    IdempotencyToken: IdempotencyTokenSchema,
    PipelineArn: PipelineArnSchema,
    PipelineName: PipelineNameSchema,
    ResourceNotFound: ResourceNotFoundSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeletePipeline', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeletepipelineModel.DeletePipelineHeaders,
    body: 'DeletePipelineRequest',
    response: { 200: 'DeletePipelineResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description:
        'Deletes a pipeline if there are no running instances of the pipeline. To delete a pipeline, you must stop all running instances of the pipeline using the <code>StopPipelineExecution</code> API. When you delete a pipeline, all instances of the pipeline are deleted.',
      operationId: 'DeletePipeline',
    },
  })
