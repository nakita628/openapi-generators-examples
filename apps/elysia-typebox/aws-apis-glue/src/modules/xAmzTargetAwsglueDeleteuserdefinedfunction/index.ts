import { Elysia } from 'elysia'
import {
  CatalogIdStringSchema,
  DeleteUserDefinedFunctionRequestSchema,
  DeleteUserDefinedFunctionResponseSchema,
  EntityNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueDeleteuserdefinedfunctionModel } from './model'

export const xAmzTargetAwsglueDeleteuserdefinedfunction = new Elysia()
  .model({
    CatalogIdString: CatalogIdStringSchema,
    DeleteUserDefinedFunctionRequest: DeleteUserDefinedFunctionRequestSchema,
    DeleteUserDefinedFunctionResponse: DeleteUserDefinedFunctionResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.DeleteUserDefinedFunction', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueDeleteuserdefinedfunctionModel.DeleteUserDefinedFunctionHeaders,
    body: 'DeleteUserDefinedFunctionRequest',
    response: {
      200: 'DeleteUserDefinedFunctionResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description: 'Deletes an existing function definition from the Data Catalog.',
      operationId: 'DeleteUserDefinedFunction',
    },
  })
