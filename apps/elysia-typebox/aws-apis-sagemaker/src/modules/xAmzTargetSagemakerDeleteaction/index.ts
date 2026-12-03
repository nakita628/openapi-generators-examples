import { Elysia } from 'elysia'
import {
  ActionArnSchema,
  DeleteActionRequestSchema,
  DeleteActionResponseSchema,
  ExperimentEntityNameSchema,
  ResourceNotFoundSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeleteactionModel } from './model'

export const xAmzTargetSagemakerDeleteaction = new Elysia()
  .model({
    ActionArn: ActionArnSchema,
    DeleteActionRequest: DeleteActionRequestSchema,
    DeleteActionResponse: DeleteActionResponseSchema,
    ExperimentEntityName: ExperimentEntityNameSchema,
    ResourceNotFound: ResourceNotFoundSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteAction', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeleteactionModel.DeleteActionHeaders,
    body: 'DeleteActionRequest',
    response: { 200: 'DeleteActionResponse', 480: 'ResourceNotFound' },
    detail: { tags: [], description: 'Deletes an action.', operationId: 'DeleteAction' },
  })
