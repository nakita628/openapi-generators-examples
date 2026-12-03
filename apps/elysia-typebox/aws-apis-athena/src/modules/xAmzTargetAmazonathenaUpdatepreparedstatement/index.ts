import { Elysia } from 'elysia'
import {
  DescriptionStringSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  QueryStringSchema,
  ResourceNotFoundExceptionSchema,
  StatementNameSchema,
  UpdatePreparedStatementInputSchema,
  UpdatePreparedStatementOutputSchema,
  WorkGroupNameSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaUpdatepreparedstatementModel } from './model'

export const xAmzTargetAmazonathenaUpdatepreparedstatement = new Elysia()
  .model({
    DescriptionString: DescriptionStringSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    QueryString: QueryStringSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StatementName: StatementNameSchema,
    UpdatePreparedStatementInput: UpdatePreparedStatementInputSchema,
    UpdatePreparedStatementOutput: UpdatePreparedStatementOutputSchema,
    WorkGroupName: WorkGroupNameSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.UpdatePreparedStatement', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaUpdatepreparedstatementModel.UpdatePreparedStatementHeaders,
    body: 'UpdatePreparedStatementInput',
    response: {
      200: 'UpdatePreparedStatementOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Updates a prepared statement.',
      operationId: 'UpdatePreparedStatement',
    },
  })
