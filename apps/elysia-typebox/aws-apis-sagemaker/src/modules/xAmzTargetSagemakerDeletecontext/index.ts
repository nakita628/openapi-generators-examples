import { Elysia } from 'elysia'
import {
  ContextArnSchema,
  DeleteContextRequestSchema,
  DeleteContextResponseSchema,
  ExperimentEntityNameSchema,
  ResourceNotFoundSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeletecontextModel } from './model'

export const xAmzTargetSagemakerDeletecontext = new Elysia()
  .model({
    ContextArn: ContextArnSchema,
    DeleteContextRequest: DeleteContextRequestSchema,
    DeleteContextResponse: DeleteContextResponseSchema,
    ExperimentEntityName: ExperimentEntityNameSchema,
    ResourceNotFound: ResourceNotFoundSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteContext', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeletecontextModel.DeleteContextHeaders,
    body: 'DeleteContextRequest',
    response: { 200: 'DeleteContextResponse', 480: 'ResourceNotFound' },
    detail: { tags: [], description: 'Deletes an context.', operationId: 'DeleteContext' },
  })
