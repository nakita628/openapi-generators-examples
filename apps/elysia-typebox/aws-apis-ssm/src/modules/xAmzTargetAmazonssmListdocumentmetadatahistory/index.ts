import { Elysia } from 'elysia'
import {
  DateTimeSchema,
  DocumentAuthorSchema,
  DocumentMetadataEnumSchema,
  DocumentMetadataResponseInfoSchema,
  DocumentNameSchema,
  DocumentReviewCommentSchema,
  DocumentReviewCommentListSchema,
  DocumentReviewCommentSourceSchema,
  DocumentReviewCommentTypeSchema,
  DocumentReviewerResponseListSchema,
  DocumentReviewerResponseSourceSchema,
  DocumentVersionSchema,
  InternalServerErrorSchema,
  InvalidDocumentSchema,
  InvalidDocumentVersionSchema,
  InvalidNextTokenSchema,
  ListDocumentMetadataHistoryRequestSchema,
  ListDocumentMetadataHistoryResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ReviewStatusSchema,
  ReviewerSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmListdocumentmetadatahistoryModel } from './model'

export const xAmzTargetAmazonssmListdocumentmetadatahistory = new Elysia()
  .model({
    DateTime: DateTimeSchema,
    DocumentAuthor: DocumentAuthorSchema,
    DocumentMetadataEnum: DocumentMetadataEnumSchema,
    DocumentMetadataResponseInfo: DocumentMetadataResponseInfoSchema,
    DocumentName: DocumentNameSchema,
    DocumentReviewComment: DocumentReviewCommentSchema,
    DocumentReviewCommentList: DocumentReviewCommentListSchema,
    DocumentReviewCommentSource: DocumentReviewCommentSourceSchema,
    DocumentReviewCommentType: DocumentReviewCommentTypeSchema,
    DocumentReviewerResponseList: DocumentReviewerResponseListSchema,
    DocumentReviewerResponseSource: DocumentReviewerResponseSourceSchema,
    DocumentVersion: DocumentVersionSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidDocument: InvalidDocumentSchema,
    InvalidDocumentVersion: InvalidDocumentVersionSchema,
    InvalidNextToken: InvalidNextTokenSchema,
    ListDocumentMetadataHistoryRequest: ListDocumentMetadataHistoryRequestSchema,
    ListDocumentMetadataHistoryResponse: ListDocumentMetadataHistoryResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ReviewStatus: ReviewStatusSchema,
    Reviewer: ReviewerSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.ListDocumentMetadataHistory', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmListdocumentmetadatahistoryModel.ListDocumentMetadataHistoryHeaders,
    body: 'ListDocumentMetadataHistoryRequest',
    response: {
      200: 'ListDocumentMetadataHistoryResponse',
      480: 'InternalServerError',
      481: 'InvalidDocument',
      482: 'InvalidDocumentVersion',
      483: 'InvalidNextToken',
    },
    detail: {
      tags: [],
      description:
        'Information about approval reviews for a version of a change template in Change Manager.',
      operationId: 'ListDocumentMetadataHistory',
    },
  })
