import { Elysia } from 'elysia'
import {
  DateTimeSchema,
  InternalServerErrorSchema,
  ListOpsItemEventsRequestSchema,
  ListOpsItemEventsResponseSchema,
  OpsItemEventFilterSchema,
  OpsItemEventFilterKeySchema,
  OpsItemEventFilterOperatorSchema,
  OpsItemEventFilterValueSchema,
  OpsItemEventFilterValuesSchema,
  OpsItemEventFiltersSchema,
  OpsItemEventMaxResultsSchema,
  OpsItemEventSummariesSchema,
  OpsItemEventSummarySchema,
  OpsItemIdentitySchema,
  OpsItemInvalidParameterExceptionSchema,
  OpsItemLimitExceededExceptionSchema,
  OpsItemNotFoundExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmListopsitemeventsModel } from './model'

export const xAmzTargetAmazonssmListopsitemevents = new Elysia()
  .model({
    DateTime: DateTimeSchema,
    InternalServerError: InternalServerErrorSchema,
    ListOpsItemEventsRequest: ListOpsItemEventsRequestSchema,
    ListOpsItemEventsResponse: ListOpsItemEventsResponseSchema,
    OpsItemEventFilter: OpsItemEventFilterSchema,
    OpsItemEventFilterKey: OpsItemEventFilterKeySchema,
    OpsItemEventFilterOperator: OpsItemEventFilterOperatorSchema,
    OpsItemEventFilterValue: OpsItemEventFilterValueSchema,
    OpsItemEventFilterValues: OpsItemEventFilterValuesSchema,
    OpsItemEventFilters: OpsItemEventFiltersSchema,
    OpsItemEventMaxResults: OpsItemEventMaxResultsSchema,
    OpsItemEventSummaries: OpsItemEventSummariesSchema,
    OpsItemEventSummary: OpsItemEventSummarySchema,
    OpsItemIdentity: OpsItemIdentitySchema,
    OpsItemInvalidParameterException: OpsItemInvalidParameterExceptionSchema,
    OpsItemLimitExceededException: OpsItemLimitExceededExceptionSchema,
    OpsItemNotFoundException: OpsItemNotFoundExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.ListOpsItemEvents', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonssmListopsitemeventsModel.ListOpsItemEventsQuery,
    headers: XAmzTargetAmazonssmListopsitemeventsModel.ListOpsItemEventsHeaders,
    body: 'ListOpsItemEventsRequest',
    response: {
      200: 'ListOpsItemEventsResponse',
      480: 'InternalServerError',
      481: 'OpsItemNotFoundException',
      482: 'OpsItemLimitExceededException',
      483: 'OpsItemInvalidParameterException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of all OpsItem events in the current Amazon Web Services Region and Amazon Web Services account. You can limit the results to events associated with specific OpsItems by specifying a filter.',
      operationId: 'ListOpsItemEvents',
    },
  })
