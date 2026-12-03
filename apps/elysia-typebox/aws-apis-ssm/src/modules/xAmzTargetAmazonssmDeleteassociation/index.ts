import { Elysia } from 'elysia'
import {
  AssociationDoesNotExistSchema,
  AssociationIdSchema,
  DeleteAssociationRequestSchema,
  DeleteAssociationResultSchema,
  DocumentARNSchema,
  InstanceIdSchema,
  InternalServerErrorSchema,
  InvalidDocumentSchema,
  InvalidInstanceIdSchema,
  TooManyUpdatesSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmDeleteassociationModel } from './model'

export const xAmzTargetAmazonssmDeleteassociation = new Elysia()
  .model({
    AssociationDoesNotExist: AssociationDoesNotExistSchema,
    AssociationId: AssociationIdSchema,
    DeleteAssociationRequest: DeleteAssociationRequestSchema,
    DeleteAssociationResult: DeleteAssociationResultSchema,
    DocumentARN: DocumentARNSchema,
    InstanceId: InstanceIdSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidDocument: InvalidDocumentSchema,
    InvalidInstanceId: InvalidInstanceIdSchema,
    TooManyUpdates: TooManyUpdatesSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.DeleteAssociation', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmDeleteassociationModel.DeleteAssociationHeaders,
    body: 'DeleteAssociationRequest',
    response: {
      200: 'DeleteAssociationResult',
      480: 'AssociationDoesNotExist',
      481: 'InternalServerError',
      482: 'InvalidDocument',
      483: 'InvalidInstanceId',
      484: 'TooManyUpdates',
    },
    detail: {
      tags: [],
      description:
        "<p>Disassociates the specified Amazon Web Services Systems Manager document (SSM document) from the specified managed node. If you created the association by using the <code>Targets</code> parameter, then you must delete the association by using the association ID.</p> <p>When you disassociate a document from a managed node, it doesn't change the configuration of the node. To change the configuration state of a managed node after you disassociate a document, you must create a new document with the desired configuration and associate it with the node.</p>",
      operationId: 'DeleteAssociation',
    },
  })
