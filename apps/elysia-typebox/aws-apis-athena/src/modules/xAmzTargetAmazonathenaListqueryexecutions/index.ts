import { Elysia } from 'elysia'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListQueryExecutionsInputSchema,
  ListQueryExecutionsOutputSchema,
  MaxQueryExecutionsCountSchema,
  QueryExecutionIdSchema,
  QueryExecutionIdListSchema,
  TokenSchema,
  WorkGroupNameSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaListqueryexecutionsModel } from './model'

export const xAmzTargetAmazonathenaListqueryexecutions = new Elysia()
  .model({
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListQueryExecutionsInput: ListQueryExecutionsInputSchema,
    ListQueryExecutionsOutput: ListQueryExecutionsOutputSchema,
    MaxQueryExecutionsCount: MaxQueryExecutionsCountSchema,
    QueryExecutionId: QueryExecutionIdSchema,
    QueryExecutionIdList: QueryExecutionIdListSchema,
    Token: TokenSchema,
    WorkGroupName: WorkGroupNameSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.ListQueryExecutions', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonathenaListqueryexecutionsModel.ListQueryExecutionsQuery,
    headers: XAmzTargetAmazonathenaListqueryexecutionsModel.ListQueryExecutionsHeaders,
    body: 'ListQueryExecutionsInput',
    response: {
      200: 'ListQueryExecutionsOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Provides a list of available query execution IDs for the queries in the specified workgroup. If a workgroup is not specified, returns a list of query execution IDs for the primary workgroup. Requires you to have access to the workgroup in which the queries ran.</p> <p>For code samples using the Amazon Web Services SDK for Java, see <a href="http://docs.aws.amazon.com/athena/latest/ug/code-samples.html">Examples and Code Samples</a> in the <i>Amazon Athena User Guide</i>.</p>',
      operationId: 'ListQueryExecutions',
    },
  })
