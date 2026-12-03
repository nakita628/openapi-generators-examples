import { Elysia } from 'elysia'
import {
  DateSchema,
  DescriptionStringSchema,
  GetPreparedStatementInputSchema,
  GetPreparedStatementOutputSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  PreparedStatementSchema,
  QueryStringSchema,
  ResourceNotFoundExceptionSchema,
  StatementNameSchema,
  WorkGroupNameSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaGetpreparedstatementModel } from './model'

export const xAmzTargetAmazonathenaGetpreparedstatement = new Elysia()
  .model({
    Date: DateSchema,
    DescriptionString: DescriptionStringSchema,
    GetPreparedStatementInput: GetPreparedStatementInputSchema,
    GetPreparedStatementOutput: GetPreparedStatementOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    PreparedStatement: PreparedStatementSchema,
    QueryString: QueryStringSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StatementName: StatementNameSchema,
    WorkGroupName: WorkGroupNameSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.GetPreparedStatement', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaGetpreparedstatementModel.GetPreparedStatementHeaders,
    body: 'GetPreparedStatementInput',
    response: {
      200: 'GetPreparedStatementOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves the prepared statement with the specified name from the specified workgroup.',
      operationId: 'GetPreparedStatement',
    },
  })
