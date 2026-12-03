import { Elysia } from 'elysia'
import {
  AssociatedInstancesSchema,
  BooleanSchema,
  DeleteDocumentRequestSchema,
  DeleteDocumentResultSchema,
  DocumentNameSchema,
  DocumentVersionSchema,
  DocumentVersionNameSchema,
  InternalServerErrorSchema,
  InvalidDocumentSchema,
  InvalidDocumentOperationSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmDeletedocumentModel } from './model'

export const xAmzTargetAmazonssmDeletedocument = new Elysia()
  .model({
    AssociatedInstances: AssociatedInstancesSchema,
    Boolean: BooleanSchema,
    DeleteDocumentRequest: DeleteDocumentRequestSchema,
    DeleteDocumentResult: DeleteDocumentResultSchema,
    DocumentName: DocumentNameSchema,
    DocumentVersion: DocumentVersionSchema,
    DocumentVersionName: DocumentVersionNameSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidDocument: InvalidDocumentSchema,
    InvalidDocumentOperation: InvalidDocumentOperationSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.DeleteDocument', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmDeletedocumentModel.DeleteDocumentHeaders,
    body: 'DeleteDocumentRequest',
    response: {
      200: 'DeleteDocumentResult',
      480: 'InternalServerError',
      481: 'InvalidDocument',
      482: 'InvalidDocumentOperation',
      483: 'AssociatedInstances',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the Amazon Web Services Systems Manager document (SSM document) and all managed node associations to the document.</p> <p>Before you delete the document, we recommend that you use <a>DeleteAssociation</a> to disassociate all managed nodes that are associated with the document.</p>',
      operationId: 'DeleteDocument',
    },
  })
