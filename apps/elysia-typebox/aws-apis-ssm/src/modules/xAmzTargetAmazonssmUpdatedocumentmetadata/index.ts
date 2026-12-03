import { Elysia } from 'elysia'
import {
  DocumentNameSchema,
  DocumentReviewActionSchema,
  DocumentReviewCommentSchema,
  DocumentReviewCommentListSchema,
  DocumentReviewCommentSourceSchema,
  DocumentReviewCommentTypeSchema,
  DocumentReviewsSchema,
  DocumentVersionSchema,
  InternalServerErrorSchema,
  InvalidDocumentSchema,
  InvalidDocumentOperationSchema,
  InvalidDocumentVersionSchema,
  UpdateDocumentMetadataRequestSchema,
  UpdateDocumentMetadataResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmUpdatedocumentmetadataModel } from './model'

export const xAmzTargetAmazonssmUpdatedocumentmetadata = new Elysia()
  .model({
    DocumentName: DocumentNameSchema,
    DocumentReviewAction: DocumentReviewActionSchema,
    DocumentReviewComment: DocumentReviewCommentSchema,
    DocumentReviewCommentList: DocumentReviewCommentListSchema,
    DocumentReviewCommentSource: DocumentReviewCommentSourceSchema,
    DocumentReviewCommentType: DocumentReviewCommentTypeSchema,
    DocumentReviews: DocumentReviewsSchema,
    DocumentVersion: DocumentVersionSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidDocument: InvalidDocumentSchema,
    InvalidDocumentOperation: InvalidDocumentOperationSchema,
    InvalidDocumentVersion: InvalidDocumentVersionSchema,
    UpdateDocumentMetadataRequest: UpdateDocumentMetadataRequestSchema,
    UpdateDocumentMetadataResponse: UpdateDocumentMetadataResponseSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.UpdateDocumentMetadata', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmUpdatedocumentmetadataModel.UpdateDocumentMetadataHeaders,
    body: 'UpdateDocumentMetadataRequest',
    response: {
      200: 'UpdateDocumentMetadataResponse',
      480: 'InternalServerError',
      481: 'InvalidDocument',
      482: 'InvalidDocumentOperation',
      483: 'InvalidDocumentVersion',
    },
    detail: {
      tags: [],
      description:
        'Updates information related to approval reviews for a specific version of a change template in Change Manager.',
      operationId: 'UpdateDocumentMetadata',
    },
  })
