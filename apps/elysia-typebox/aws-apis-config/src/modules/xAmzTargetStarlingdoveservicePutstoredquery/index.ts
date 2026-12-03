import { Elysia } from 'elysia'
import {
  PutStoredQueryRequestSchema,
  PutStoredQueryResponseSchema,
  QueryArnSchema,
  QueryDescriptionSchema,
  QueryExpressionSchema,
  QueryIdSchema,
  QueryNameSchema,
  ResourceConcurrentModificationExceptionSchema,
  StoredQuerySchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsListSchema,
  TooManyTagsExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveservicePutstoredqueryModel } from './model'

export const xAmzTargetStarlingdoveservicePutstoredquery = new Elysia()
  .model({
    PutStoredQueryRequest: PutStoredQueryRequestSchema,
    PutStoredQueryResponse: PutStoredQueryResponseSchema,
    QueryArn: QueryArnSchema,
    QueryDescription: QueryDescriptionSchema,
    QueryExpression: QueryExpressionSchema,
    QueryId: QueryIdSchema,
    QueryName: QueryNameSchema,
    ResourceConcurrentModificationException: ResourceConcurrentModificationExceptionSchema,
    StoredQuery: StoredQuerySchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    TagsList: TagsListSchema,
    TooManyTagsException: TooManyTagsExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=StarlingDoveService.PutStoredQuery', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStarlingdoveservicePutstoredqueryModel.PutStoredQueryHeaders,
    body: 'PutStoredQueryRequest',
    response: {
      200: 'PutStoredQueryResponse',
      480: 'ValidationException',
      481: 'TooManyTagsException',
      482: 'ResourceConcurrentModificationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Saves a new query or updates an existing saved query. The <code>QueryName</code> must be unique for a single Amazon Web Services account and a single Amazon Web Services Region. You can create upto 300 queries in a single Amazon Web Services account and a single Amazon Web Services Region.</p> <note> <p> <code>PutStoredQuery</code> is an idempotent API. Subsequent requests won’t create a duplicate resource if one was already created. If a following request has different <code>tags</code> values, Config will ignore these differences and treat it as an idempotent request of the previous. In this case, <code>tags</code> will not be updated, even if they are different.</p> </note>',
      operationId: 'PutStoredQuery',
    },
  })
