import { Elysia } from 'elysia'
import {
  BatchGetPreparedStatementInputSchema,
  BatchGetPreparedStatementOutputSchema,
  DateSchema,
  DescriptionStringSchema,
  ErrorCodeSchema,
  ErrorMessageSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  PreparedStatementSchema,
  PreparedStatementDetailsListSchema,
  PreparedStatementNameListSchema,
  QueryStringSchema,
  StatementNameSchema,
  UnprocessedPreparedStatementNameSchema,
  UnprocessedPreparedStatementNameListSchema,
  WorkGroupNameSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaBatchgetpreparedstatementModel } from './model'

export const xAmzTargetAmazonathenaBatchgetpreparedstatement = new Elysia()
  .model({
    BatchGetPreparedStatementInput: BatchGetPreparedStatementInputSchema,
    BatchGetPreparedStatementOutput: BatchGetPreparedStatementOutputSchema,
    Date: DateSchema,
    DescriptionString: DescriptionStringSchema,
    ErrorCode: ErrorCodeSchema,
    ErrorMessage: ErrorMessageSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    PreparedStatement: PreparedStatementSchema,
    PreparedStatementDetailsList: PreparedStatementDetailsListSchema,
    PreparedStatementNameList: PreparedStatementNameListSchema,
    QueryString: QueryStringSchema,
    StatementName: StatementNameSchema,
    UnprocessedPreparedStatementName: UnprocessedPreparedStatementNameSchema,
    UnprocessedPreparedStatementNameList: UnprocessedPreparedStatementNameListSchema,
    WorkGroupName: WorkGroupNameSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.BatchGetPreparedStatement', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaBatchgetpreparedstatementModel.BatchGetPreparedStatementHeaders,
    body: 'BatchGetPreparedStatementInput',
    response: {
      200: 'BatchGetPreparedStatementOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        'Returns the details of a single prepared statement or a list of up to 256 prepared statements for the array of prepared statement names that you provide. Requires you to have access to the workgroup to which the prepared statements belong. If a prepared statement cannot be retrieved for the name specified, the statement is listed in <code>UnprocessedPreparedStatementNames</code>.',
      operationId: 'BatchGetPreparedStatement',
    },
  })
