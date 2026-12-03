import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DateTimeSchema,
  DocumentARNSchema,
  DocumentDisplayNameSchema,
  DocumentFormatSchema,
  DocumentNameSchema,
  DocumentStatusSchema,
  DocumentStatusInformationSchema,
  DocumentVersionSchema,
  DocumentVersionInfoSchema,
  DocumentVersionListSchema,
  DocumentVersionNameSchema,
  InternalServerErrorSchema,
  InvalidDocumentSchema,
  InvalidNextTokenSchema,
  ListDocumentVersionsRequestSchema,
  ListDocumentVersionsResultSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ReviewStatusSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmListdocumentversionsModel } from './model'

export const xAmzTargetAmazonssmListdocumentversions = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DateTime: DateTimeSchema,
    DocumentARN: DocumentARNSchema,
    DocumentDisplayName: DocumentDisplayNameSchema,
    DocumentFormat: DocumentFormatSchema,
    DocumentName: DocumentNameSchema,
    DocumentStatus: DocumentStatusSchema,
    DocumentStatusInformation: DocumentStatusInformationSchema,
    DocumentVersion: DocumentVersionSchema,
    DocumentVersionInfo: DocumentVersionInfoSchema,
    DocumentVersionList: DocumentVersionListSchema,
    DocumentVersionName: DocumentVersionNameSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidDocument: InvalidDocumentSchema,
    InvalidNextToken: InvalidNextTokenSchema,
    ListDocumentVersionsRequest: ListDocumentVersionsRequestSchema,
    ListDocumentVersionsResult: ListDocumentVersionsResultSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ReviewStatus: ReviewStatusSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.ListDocumentVersions', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonssmListdocumentversionsModel.ListDocumentVersionsQuery,
    headers: XAmzTargetAmazonssmListdocumentversionsModel.ListDocumentVersionsHeaders,
    body: 'ListDocumentVersionsRequest',
    response: {
      200: 'ListDocumentVersionsResult',
      480: 'InternalServerError',
      481: 'InvalidNextToken',
      482: 'InvalidDocument',
    },
    detail: {
      tags: [],
      description: 'List all versions for a document.',
      operationId: 'ListDocumentVersions',
    },
  })
