import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DescribeFeaturedResultsSetRequestSchema,
  DescribeFeaturedResultsSetResponseSchema,
  DocumentIdSchema,
  FeaturedDocumentMissingSchema,
  FeaturedDocumentMissingListSchema,
  FeaturedDocumentWithMetadataSchema,
  FeaturedDocumentWithMetadataListSchema,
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
  StringSchema,
  ThrottlingExceptionSchema,
  UrlSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceDescribefeaturedresultssetModel } from './model'

export const xAmzTargetAwskendrafrontendserviceDescribefeaturedresultsset = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DescribeFeaturedResultsSetRequest: DescribeFeaturedResultsSetRequestSchema,
    DescribeFeaturedResultsSetResponse: DescribeFeaturedResultsSetResponseSchema,
    DocumentId: DocumentIdSchema,
    FeaturedDocumentMissing: FeaturedDocumentMissingSchema,
    FeaturedDocumentMissingList: FeaturedDocumentMissingListSchema,
    FeaturedDocumentWithMetadata: FeaturedDocumentWithMetadataSchema,
    FeaturedDocumentWithMetadataList: FeaturedDocumentWithMetadataListSchema,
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
    String: StringSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Url: UrlSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSKendraFrontendService.DescribeFeaturedResultsSet',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwskendrafrontendserviceDescribefeaturedresultssetModel.DescribeFeaturedResultsSetHeaders,
      body: 'DescribeFeaturedResultsSetRequest',
      response: {
        200: 'DescribeFeaturedResultsSetResponse',
        480: 'ResourceNotFoundException',
        481: 'AccessDeniedException',
        482: 'ValidationException',
        483: 'ThrottlingException',
        484: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          "Gets information about a set of featured results. Features results are placed above all other results for certain queries. If there's an exact match of a query, then one or more specific documents are featured in the search results.",
        operationId: 'DescribeFeaturedResultsSet',
      },
    },
  )
