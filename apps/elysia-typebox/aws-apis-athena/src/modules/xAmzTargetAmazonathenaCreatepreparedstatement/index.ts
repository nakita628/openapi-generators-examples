import { Elysia } from 'elysia'
import {
  CreatePreparedStatementInputSchema,
  CreatePreparedStatementOutputSchema,
  DescriptionStringSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  QueryStringSchema,
  StatementNameSchema,
  WorkGroupNameSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaCreatepreparedstatementModel } from './model'

export const xAmzTargetAmazonathenaCreatepreparedstatement = new Elysia()
  .model({
    CreatePreparedStatementInput: CreatePreparedStatementInputSchema,
    CreatePreparedStatementOutput: CreatePreparedStatementOutputSchema,
    DescriptionString: DescriptionStringSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    QueryString: QueryStringSchema,
    StatementName: StatementNameSchema,
    WorkGroupName: WorkGroupNameSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.CreatePreparedStatement', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaCreatepreparedstatementModel.CreatePreparedStatementHeaders,
    body: 'CreatePreparedStatementInput',
    response: {
      200: 'CreatePreparedStatementOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description: 'Creates a prepared statement for use with SQL queries in Athena.',
      operationId: 'CreatePreparedStatement',
    },
  })
