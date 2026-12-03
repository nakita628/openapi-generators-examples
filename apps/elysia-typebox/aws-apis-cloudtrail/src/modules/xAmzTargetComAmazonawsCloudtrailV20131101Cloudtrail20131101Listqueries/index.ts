import { Elysia } from 'elysia'
import {
  DateSchema,
  EventDataStoreARNInvalidExceptionSchema,
  EventDataStoreArnSchema,
  EventDataStoreNotFoundExceptionSchema,
  InactiveEventDataStoreExceptionSchema,
  InvalidDateRangeExceptionSchema,
  InvalidMaxResultsExceptionSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidQueryStatusExceptionSchema,
  ListQueriesMaxResultsCountSchema,
  ListQueriesRequestSchema,
  ListQueriesResponseSchema,
  NoManagementAccountSLRExistsExceptionSchema,
  OperationNotPermittedExceptionSchema,
  PaginationTokenSchema,
  QueriesSchema,
  QuerySchema,
  QueryStatusSchema,
  UUIDSchema,
  UnsupportedOperationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101ListqueriesModel } from './model'

export const xAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101Listqueries = new Elysia()
  .model({
    Date: DateSchema,
    EventDataStoreARNInvalidException: EventDataStoreARNInvalidExceptionSchema,
    EventDataStoreArn: EventDataStoreArnSchema,
    EventDataStoreNotFoundException: EventDataStoreNotFoundExceptionSchema,
    InactiveEventDataStoreException: InactiveEventDataStoreExceptionSchema,
    InvalidDateRangeException: InvalidDateRangeExceptionSchema,
    InvalidMaxResultsException: InvalidMaxResultsExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidQueryStatusException: InvalidQueryStatusExceptionSchema,
    ListQueriesMaxResultsCount: ListQueriesMaxResultsCountSchema,
    ListQueriesRequest: ListQueriesRequestSchema,
    ListQueriesResponse: ListQueriesResponseSchema,
    NoManagementAccountSLRExistsException: NoManagementAccountSLRExistsExceptionSchema,
    OperationNotPermittedException: OperationNotPermittedExceptionSchema,
    PaginationToken: PaginationTokenSchema,
    Queries: QueriesSchema,
    Query: QuerySchema,
    QueryStatus: QueryStatusSchema,
    UUID: UUIDSchema,
    UnsupportedOperationException: UnsupportedOperationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListQueries',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101ListqueriesModel.ListQueriesQuery,
      headers:
        XAmzTargetComAmazonawsCloudtrailV20131101Cloudtrail20131101ListqueriesModel.ListQueriesHeaders,
      body: 'ListQueriesRequest',
      response: {
        200: 'ListQueriesResponse',
        480: 'EventDataStoreARNInvalidException',
        481: 'EventDataStoreNotFoundException',
        482: 'InactiveEventDataStoreException',
        483: 'InvalidDateRangeException',
        484: 'InvalidMaxResultsException',
        485: 'InvalidNextTokenException',
        486: 'InvalidParameterException',
        487: 'InvalidQueryStatusException',
        488: 'OperationNotPermittedException',
        489: 'UnsupportedOperationException',
        490: 'NoManagementAccountSLRExistsException',
      },
      detail: {
        tags: [],
        description:
          'Returns a list of queries and query statuses for the past seven days. You must specify an ARN value for <code>EventDataStore</code>. Optionally, to shorten the list of results, you can specify a time range, formatted as timestamps, by adding <code>StartTime</code> and <code>EndTime</code> parameters, and a <code>QueryStatus</code> value. Valid values for <code>QueryStatus</code> include <code>QUEUED</code>, <code>RUNNING</code>, <code>FINISHED</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, or <code>CANCELLED</code>.',
        operationId: 'ListQueries',
      },
    },
  )
