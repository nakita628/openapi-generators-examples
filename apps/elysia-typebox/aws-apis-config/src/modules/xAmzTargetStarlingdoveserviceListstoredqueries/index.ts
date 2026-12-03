import { Elysia } from 'elysia'
import {
  InvalidNextTokenExceptionSchema,
  LimitSchema,
  ListStoredQueriesRequestSchema,
  ListStoredQueriesResponseSchema,
  QueryArnSchema,
  QueryDescriptionSchema,
  QueryIdSchema,
  QueryNameSchema,
  StoredQueryMetadataSchema,
  StoredQueryMetadataListSchema,
  StringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceListstoredqueriesModel } from './model'

export const xAmzTargetStarlingdoveserviceListstoredqueries = new Elysia()
  .model({
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    Limit: LimitSchema,
    ListStoredQueriesRequest: ListStoredQueriesRequestSchema,
    ListStoredQueriesResponse: ListStoredQueriesResponseSchema,
    QueryArn: QueryArnSchema,
    QueryDescription: QueryDescriptionSchema,
    QueryId: QueryIdSchema,
    QueryName: QueryNameSchema,
    StoredQueryMetadata: StoredQueryMetadataSchema,
    StoredQueryMetadataList: StoredQueryMetadataListSchema,
    String: StringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=StarlingDoveService.ListStoredQueries', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetStarlingdoveserviceListstoredqueriesModel.ListStoredQueriesQuery,
    headers: XAmzTargetStarlingdoveserviceListstoredqueriesModel.ListStoredQueriesHeaders,
    body: 'ListStoredQueriesRequest',
    response: {
      200: 'ListStoredQueriesResponse',
      480: 'ValidationException',
      481: 'InvalidNextTokenException',
    },
    detail: {
      tags: [],
      description:
        'Lists the stored queries for a single Amazon Web Services account and a single Amazon Web Services Region. The default is 100. ',
      operationId: 'ListStoredQueries',
    },
  })
