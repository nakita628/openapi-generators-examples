import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  IndexIdSchema,
  IntegerSchema,
  InternalServerExceptionSchema,
  ListQuerySuggestionsBlockListsRequestSchema,
  ListQuerySuggestionsBlockListsResponseSchema,
  MaxResultsIntegerForListQuerySuggestionsBlockListsSchema,
  NextTokenSchema,
  QuerySuggestionsBlockListIdSchema,
  QuerySuggestionsBlockListNameSchema,
  QuerySuggestionsBlockListStatusSchema,
  QuerySuggestionsBlockListSummarySchema,
  QuerySuggestionsBlockListSummaryItemsSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwskendrafrontendserviceListquerysuggestionsblocklistsModel } from './model'

export const xAmzTargetAwskendrafrontendserviceListquerysuggestionsblocklists = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    IndexId: IndexIdSchema,
    Integer: IntegerSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListQuerySuggestionsBlockListsRequest: ListQuerySuggestionsBlockListsRequestSchema,
    ListQuerySuggestionsBlockListsResponse: ListQuerySuggestionsBlockListsResponseSchema,
    MaxResultsIntegerForListQuerySuggestionsBlockLists:
      MaxResultsIntegerForListQuerySuggestionsBlockListsSchema,
    NextToken: NextTokenSchema,
    QuerySuggestionsBlockListId: QuerySuggestionsBlockListIdSchema,
    QuerySuggestionsBlockListName: QuerySuggestionsBlockListNameSchema,
    QuerySuggestionsBlockListStatus: QuerySuggestionsBlockListStatusSchema,
    QuerySuggestionsBlockListSummary: QuerySuggestionsBlockListSummarySchema,
    QuerySuggestionsBlockListSummaryItems: QuerySuggestionsBlockListSummaryItemsSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSKendraFrontendService.ListQuerySuggestionsBlockLists',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwskendrafrontendserviceListquerysuggestionsblocklistsModel.ListQuerySuggestionsBlockListsQuery,
      headers:
        XAmzTargetAwskendrafrontendserviceListquerysuggestionsblocklistsModel.ListQuerySuggestionsBlockListsHeaders,
      body: 'ListQuerySuggestionsBlockListsRequest',
      response: {
        200: 'ListQuerySuggestionsBlockListsResponse',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'ThrottlingException',
        483: 'AccessDeniedException',
        484: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          '<p>Lists the block lists used for query suggestions for an index.</p> <p>For information on the current quota limits for block lists, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/quotas.html">Quotas for Amazon Kendra</a>.</p> <p> <code>ListQuerySuggestionsBlockLists</code> is currently not supported in the Amazon Web Services GovCloud (US-West) region.</p>',
        operationId: 'ListQuerySuggestionsBlockLists',
      },
    },
  )
