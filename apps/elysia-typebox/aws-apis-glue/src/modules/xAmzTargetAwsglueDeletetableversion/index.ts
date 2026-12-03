import { Elysia } from 'elysia'
import {
  CatalogIdStringSchema,
  DeleteTableVersionRequestSchema,
  DeleteTableVersionResponseSchema,
  EntityNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  VersionStringSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueDeletetableversionModel } from './model'

export const xAmzTargetAwsglueDeletetableversion = new Elysia()
  .model({
    CatalogIdString: CatalogIdStringSchema,
    DeleteTableVersionRequest: DeleteTableVersionRequestSchema,
    DeleteTableVersionResponse: DeleteTableVersionResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    VersionString: VersionStringSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.DeleteTableVersion', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueDeletetableversionModel.DeleteTableVersionHeaders,
    body: 'DeleteTableVersionRequest',
    response: {
      200: 'DeleteTableVersionResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description: 'Deletes a specified version of a table.',
      operationId: 'DeleteTableVersion',
    },
  })
