import { Elysia } from 'elysia'
import {
  DateSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListPreparedStatementsInputSchema,
  ListPreparedStatementsOutputSchema,
  MaxPreparedStatementsCountSchema,
  PreparedStatementSummarySchema,
  PreparedStatementsListSchema,
  StatementNameSchema,
  TokenSchema,
  WorkGroupNameSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaListpreparedstatementsModel } from './model'

export const xAmzTargetAmazonathenaListpreparedstatements = new Elysia()
  .model({
    Date: DateSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListPreparedStatementsInput: ListPreparedStatementsInputSchema,
    ListPreparedStatementsOutput: ListPreparedStatementsOutputSchema,
    MaxPreparedStatementsCount: MaxPreparedStatementsCountSchema,
    PreparedStatementSummary: PreparedStatementSummarySchema,
    PreparedStatementsList: PreparedStatementsListSchema,
    StatementName: StatementNameSchema,
    Token: TokenSchema,
    WorkGroupName: WorkGroupNameSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.ListPreparedStatements', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonathenaListpreparedstatementsModel.ListPreparedStatementsQuery,
    headers: XAmzTargetAmazonathenaListpreparedstatementsModel.ListPreparedStatementsHeaders,
    body: 'ListPreparedStatementsInput',
    response: {
      200: 'ListPreparedStatementsOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description: 'Lists the prepared statements in the specified workgroup.',
      operationId: 'ListPreparedStatements',
    },
  })
