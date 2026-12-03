import { Elysia } from 'elysia'
import {
  DeletePreparedStatementInputSchema,
  DeletePreparedStatementOutputSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StatementNameSchema,
  WorkGroupNameSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaDeletepreparedstatementModel } from './model'

export const xAmzTargetAmazonathenaDeletepreparedstatement = new Elysia()
  .model({
    DeletePreparedStatementInput: DeletePreparedStatementInputSchema,
    DeletePreparedStatementOutput: DeletePreparedStatementOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StatementName: StatementNameSchema,
    WorkGroupName: WorkGroupNameSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.DeletePreparedStatement', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaDeletepreparedstatementModel.DeletePreparedStatementHeaders,
    body: 'DeletePreparedStatementInput',
    response: {
      200: 'DeletePreparedStatementOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Deletes the prepared statement with the specified name from the specified workgroup.',
      operationId: 'DeletePreparedStatement',
    },
  })
