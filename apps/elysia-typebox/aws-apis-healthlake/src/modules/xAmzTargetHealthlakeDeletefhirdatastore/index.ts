import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BoundedLengthStringSchema,
  ConflictExceptionSchema,
  DatastoreArnSchema,
  DatastoreIdSchema,
  DatastoreStatusSchema,
  DeleteFHIRDatastoreRequestSchema,
  DeleteFHIRDatastoreResponseSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetHealthlakeDeletefhirdatastoreModel } from './model'

export const xAmzTargetHealthlakeDeletefhirdatastore = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    BoundedLengthString: BoundedLengthStringSchema,
    ConflictException: ConflictExceptionSchema,
    DatastoreArn: DatastoreArnSchema,
    DatastoreId: DatastoreIdSchema,
    DatastoreStatus: DatastoreStatusSchema,
    DeleteFHIRDatastoreRequest: DeleteFHIRDatastoreRequestSchema,
    DeleteFHIRDatastoreResponse: DeleteFHIRDatastoreResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=HealthLake.DeleteFHIRDatastore', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetHealthlakeDeletefhirdatastoreModel.DeleteFHIRDatastoreHeaders,
    body: 'DeleteFHIRDatastoreRequest',
    response: {
      200: 'DeleteFHIRDatastoreResponse',
      480: 'AccessDeniedException',
      481: 'ConflictException',
      482: 'ValidationException',
      483: 'ResourceNotFoundException',
      484: 'ThrottlingException',
      485: 'InternalServerException',
    },
    detail: { tags: [], description: 'Deletes a Data Store. ', operationId: 'DeleteFHIRDatastore' },
  })
