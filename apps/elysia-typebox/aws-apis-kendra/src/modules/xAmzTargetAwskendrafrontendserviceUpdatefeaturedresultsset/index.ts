import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DocumentIdSchema,
  FeaturedDocumentSchema,
  FeaturedDocumentListSchema,
  FeaturedResultsConflictExceptionSchema,
  FeaturedResultsSetSchema,
  FeaturedResultsSetDescriptionSchema,
  FeaturedResultsSetIdSchema,
  FeaturedResultsSetNameSchema,
  FeaturedResultsSetStatusSchema,
  IndexIdSchema,
  InternalServerExceptionSchema,
  LongSchema,
  QueryTextSchema,
  QueryTextListSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateFeaturedResultsSetRequestSchema,
  UpdateFeaturedResultsSetResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceUpdatefeaturedresultssetModel } from './model'

export const xAmzTargetAwskendrafrontendserviceUpdatefeaturedresultsset = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DocumentId: DocumentIdSchema,
    FeaturedDocument: FeaturedDocumentSchema,
    FeaturedDocumentList: FeaturedDocumentListSchema,
    FeaturedResultsConflictException: FeaturedResultsConflictExceptionSchema,
    FeaturedResultsSet: FeaturedResultsSetSchema,
    FeaturedResultsSetDescription: FeaturedResultsSetDescriptionSchema,
    FeaturedResultsSetId: FeaturedResultsSetIdSchema,
    FeaturedResultsSetName: FeaturedResultsSetNameSchema,
    FeaturedResultsSetStatus: FeaturedResultsSetStatusSchema,
    IndexId: IndexIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    Long: LongSchema,
    QueryText: QueryTextSchema,
    QueryTextList: QueryTextListSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateFeaturedResultsSetRequest: UpdateFeaturedResultsSetRequestSchema,
    UpdateFeaturedResultsSetResponse: UpdateFeaturedResultsSetResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSKendraFrontendService.UpdateFeaturedResultsSet',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwskendrafrontendserviceUpdatefeaturedresultssetModel.UpdateFeaturedResultsSetHeaders,
      body: 'UpdateFeaturedResultsSetRequest',
      response: {
        200: 'UpdateFeaturedResultsSetResponse',
        480: 'ResourceNotFoundException',
        481: 'AccessDeniedException',
        482: 'FeaturedResultsConflictException',
        483: 'ValidationException',
        484: 'ThrottlingException',
        485: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          'Updates a set of featured results. Features results are placed above all other results for certain queries. You map specific queries to specific documents for featuring in the results. If a query contains an exact match of a query, then one or more specific documents are featured in the search results.',
        operationId: 'UpdateFeaturedResultsSet',
      },
    },
  )
