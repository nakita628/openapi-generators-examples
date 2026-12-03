import { Elysia } from 'elysia'
import {
  DeleteDocumentClassifierRequestSchema,
  DeleteDocumentClassifierResponseSchema,
  DocumentClassifierArnSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceUnavailableExceptionSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127DeletedocumentclassifierModel } from './model'

export const xAmzTargetComprehend20171127Deletedocumentclassifier = new Elysia()
  .model({
    DeleteDocumentClassifierRequest: DeleteDocumentClassifierRequestSchema,
    DeleteDocumentClassifierResponse: DeleteDocumentClassifierResponseSchema,
    DocumentClassifierArn: DocumentClassifierArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceUnavailableException: ResourceUnavailableExceptionSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/#X-Amz-Target=Comprehend_20171127.DeleteDocumentClassifier', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetComprehend20171127DeletedocumentclassifierModel.DeleteDocumentClassifierHeaders,
    body: 'DeleteDocumentClassifierRequest',
    response: {
      200: 'DeleteDocumentClassifierResponse',
      480: 'InvalidRequestException',
      481: 'TooManyRequestsException',
      482: 'ResourceNotFoundException',
      483: 'ResourceUnavailableException',
      484: 'ResourceInUseException',
      485: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a previously created document classifier</p> <p>Only those classifiers that are in terminated states (IN_ERROR, TRAINED) will be deleted. If an active inference job is using the model, a <code>ResourceInUseException</code> will be returned.</p> <p>This is an asynchronous action that puts the classifier into a DELETING state, and it is then removed by a background job. Once removed, the classifier disappears from your account and is no longer available for use. </p>',
      operationId: 'DeleteDocumentClassifier',
    },
  })
