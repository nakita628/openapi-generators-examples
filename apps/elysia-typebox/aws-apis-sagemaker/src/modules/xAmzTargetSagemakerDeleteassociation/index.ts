import { Elysia } from 'elysia'
import {
  AssociationEntityArnSchema,
  DeleteAssociationRequestSchema,
  DeleteAssociationResponseSchema,
  ResourceNotFoundSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeleteassociationModel } from './model'

export const xAmzTargetSagemakerDeleteassociation = new Elysia()
  .model({
    AssociationEntityArn: AssociationEntityArnSchema,
    DeleteAssociationRequest: DeleteAssociationRequestSchema,
    DeleteAssociationResponse: DeleteAssociationResponseSchema,
    ResourceNotFound: ResourceNotFoundSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteAssociation', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeleteassociationModel.DeleteAssociationHeaders,
    body: 'DeleteAssociationRequest',
    response: { 200: 'DeleteAssociationResponse', 480: 'ResourceNotFound' },
    detail: { tags: [], description: 'Deletes an association.', operationId: 'DeleteAssociation' },
  })
