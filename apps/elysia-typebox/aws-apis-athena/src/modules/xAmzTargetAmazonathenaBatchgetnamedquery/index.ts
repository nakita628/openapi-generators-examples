import { Elysia } from 'elysia'
import {
  BatchGetNamedQueryInputSchema,
  BatchGetNamedQueryOutputSchema,
  DatabaseStringSchema,
  DescriptionStringSchema,
  ErrorCodeSchema,
  ErrorMessageSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  NameStringSchema,
  NamedQuerySchema,
  NamedQueryIdSchema,
  NamedQueryIdListSchema,
  NamedQueryListSchema,
  QueryStringSchema,
  UnprocessedNamedQueryIdSchema,
  UnprocessedNamedQueryIdListSchema,
  WorkGroupNameSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaBatchgetnamedqueryModel } from './model'

export const xAmzTargetAmazonathenaBatchgetnamedquery = new Elysia()
  .model({
    BatchGetNamedQueryInput: BatchGetNamedQueryInputSchema,
    BatchGetNamedQueryOutput: BatchGetNamedQueryOutputSchema,
    DatabaseString: DatabaseStringSchema,
    DescriptionString: DescriptionStringSchema,
    ErrorCode: ErrorCodeSchema,
    ErrorMessage: ErrorMessageSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NameString: NameStringSchema,
    NamedQuery: NamedQuerySchema,
    NamedQueryId: NamedQueryIdSchema,
    NamedQueryIdList: NamedQueryIdListSchema,
    NamedQueryList: NamedQueryListSchema,
    QueryString: QueryStringSchema,
    UnprocessedNamedQueryId: UnprocessedNamedQueryIdSchema,
    UnprocessedNamedQueryIdList: UnprocessedNamedQueryIdListSchema,
    WorkGroupName: WorkGroupNameSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.BatchGetNamedQuery', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaBatchgetnamedqueryModel.BatchGetNamedQueryHeaders,
    body: 'BatchGetNamedQueryInput',
    response: {
      200: 'BatchGetNamedQueryOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        'Returns the details of a single named query or a list of up to 50 queries, which you provide as an array of query ID strings. Requires you to have access to the workgroup in which the queries were saved. Use <a>ListNamedQueriesInput</a> to get the list of named query IDs in the specified workgroup. If information could not be retrieved for a submitted query ID, information about the query ID submitted is listed under <a>UnprocessedNamedQueryId</a>. Named queries differ from executed queries. Use <a>BatchGetQueryExecutionInput</a> to get details about each unique query execution, and <a>ListQueryExecutionsInput</a> to get a list of query execution IDs.',
      operationId: 'BatchGetNamedQuery',
    },
  })
