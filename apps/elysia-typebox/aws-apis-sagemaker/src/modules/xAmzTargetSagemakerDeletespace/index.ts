import { Elysia, t } from 'elysia'
import {
  DeleteSpaceRequestSchema,
  DomainIdSchema,
  ResourceInUseSchema,
  ResourceNotFoundSchema,
  SpaceNameSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeletespaceModel } from './model'

export const xAmzTargetSagemakerDeletespace = new Elysia()
  .model({
    DeleteSpaceRequest: DeleteSpaceRequestSchema,
    DomainId: DomainIdSchema,
    ResourceInUse: ResourceInUseSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    SpaceName: SpaceNameSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteSpace', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeletespaceModel.DeleteSpaceHeaders,
    body: 'DeleteSpaceRequest',
    response: { 200: t.Void(), 480: 'ResourceInUse', 481: 'ResourceNotFound' },
    detail: { tags: [], description: 'Used to delete a space.', operationId: 'DeleteSpace' },
  })
