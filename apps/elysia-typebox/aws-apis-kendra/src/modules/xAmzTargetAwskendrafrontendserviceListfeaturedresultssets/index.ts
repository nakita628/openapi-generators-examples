import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  FeaturedResultsSetIdSchema,
  FeaturedResultsSetNameSchema,
  FeaturedResultsSetStatusSchema,
  FeaturedResultsSetSummarySchema,
  FeaturedResultsSetSummaryItemsSchema,
  IndexIdSchema,
  InternalServerExceptionSchema,
  ListFeaturedResultsSetsRequestSchema,
  ListFeaturedResultsSetsResponseSchema,
  LongSchema,
  MaxResultsIntegerForListFeaturedResultsSetsRequestSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceListfeaturedresultssetsModel } from './model'

export const xAmzTargetAwskendrafrontendserviceListfeaturedresultssets = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    FeaturedResultsSetId: FeaturedResultsSetIdSchema,
    FeaturedResultsSetName: FeaturedResultsSetNameSchema,
    FeaturedResultsSetStatus: FeaturedResultsSetStatusSchema,
    FeaturedResultsSetSummary: FeaturedResultsSetSummarySchema,
    FeaturedResultsSetSummaryItems: FeaturedResultsSetSummaryItemsSchema,
    IndexId: IndexIdSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListFeaturedResultsSetsRequest: ListFeaturedResultsSetsRequestSchema,
    ListFeaturedResultsSetsResponse: ListFeaturedResultsSetsResponseSchema,
    Long: LongSchema,
    MaxResultsIntegerForListFeaturedResultsSetsRequest:
      MaxResultsIntegerForListFeaturedResultsSetsRequestSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSKendraFrontendService.ListFeaturedResultsSets',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwskendrafrontendserviceListfeaturedresultssetsModel.ListFeaturedResultsSetsHeaders,
      body: 'ListFeaturedResultsSetsRequest',
      response: {
        200: 'ListFeaturedResultsSetsResponse',
        480: 'ResourceNotFoundException',
        481: 'AccessDeniedException',
        482: 'ValidationException',
        483: 'ThrottlingException',
        484: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          "Lists all your sets of featured results for a given index. Features results are placed above all other results for certain queries. If there's an exact match of a query, then one or more specific documents are featured in the search results.",
        operationId: 'ListFeaturedResultsSets',
      },
    },
  )
