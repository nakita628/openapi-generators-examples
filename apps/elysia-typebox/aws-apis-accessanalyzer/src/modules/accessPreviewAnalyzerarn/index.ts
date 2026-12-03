import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccessPreviewIdSchema,
  AccessPreviewStatusSchema,
  AccessPreviewStatusReasonSchema,
  AccessPreviewStatusReasonCodeSchema,
  AccessPreviewSummarySchema,
  AccessPreviewsListSchema,
  AnalyzerArnSchema,
  InternalServerExceptionSchema,
  ListAccessPreviewsResponseSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  TokenSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { AccessPreviewAnalyzerarnModel } from './model'

export const accessPreviewAnalyzerarn = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccessPreviewId: AccessPreviewIdSchema,
    AccessPreviewStatus: AccessPreviewStatusSchema,
    AccessPreviewStatusReason: AccessPreviewStatusReasonSchema,
    AccessPreviewStatusReasonCode: AccessPreviewStatusReasonCodeSchema,
    AccessPreviewSummary: AccessPreviewSummarySchema,
    AccessPreviewsList: AccessPreviewsListSchema,
    AnalyzerArn: AnalyzerArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListAccessPreviewsResponse: ListAccessPreviewsResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    Token: TokenSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/access-preview#analyzerArn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AccessPreviewAnalyzerarnModel.ListAccessPreviewsQuery,
    headers: AccessPreviewAnalyzerarnModel.ListAccessPreviewsHeaders,
    response: {
      200: 'ListAccessPreviewsResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Retrieves a list of access previews for the specified analyzer.',
      operationId: 'ListAccessPreviews',
    },
  })
