import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DatabaseSchema,
  DateSchema,
  InternalServerExceptionSchema,
  InvalidEndpointExceptionSchema,
  LongSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  StringSchema,
  StringValue2048Schema,
  ThrottlingExceptionSchema,
  UpdateDatabaseRequestSchema,
  UpdateDatabaseResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTimestream20181101UpdatedatabaseModel } from './model'

export const xAmzTargetTimestream20181101Updatedatabase = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Database: DatabaseSchema,
    Date: DateSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidEndpointException: InvalidEndpointExceptionSchema,
    Long: LongSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    String: StringSchema,
    StringValue2048: StringValue2048Schema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateDatabaseRequest: UpdateDatabaseRequestSchema,
    UpdateDatabaseResponse: UpdateDatabaseResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=Timestream_20181101.UpdateDatabase', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTimestream20181101UpdatedatabaseModel.UpdateDatabaseHeaders,
    body: 'UpdateDatabaseRequest',
    response: {
      200: 'UpdateDatabaseResponse',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ResourceNotFoundException',
      483: 'ServiceQuotaExceededException',
      484: 'ThrottlingException',
      485: 'InternalServerException',
      486: 'InvalidEndpointException',
    },
    detail: {
      tags: [],
      description:
        '<p> Modifies the KMS key for an existing database. While updating the database, you must specify the database name and the identifier of the new KMS key to be used (<code>KmsKeyId</code>). If there are any concurrent <code>UpdateDatabase</code> requests, first writer wins. </p> <p>See <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.update-db.html">code sample</a> for details.</p>',
      operationId: 'UpdateDatabase',
    },
  })
