import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeleteDatabaseRequestSchema,
  InternalServerExceptionSchema,
  InvalidEndpointExceptionSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTimestream20181101DeletedatabaseModel } from './model'

export const xAmzTargetTimestream20181101Deletedatabase = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeleteDatabaseRequest: DeleteDatabaseRequestSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidEndpointException: InvalidEndpointExceptionSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=Timestream_20181101.DeleteDatabase', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTimestream20181101DeletedatabaseModel.DeleteDatabaseHeaders,
    body: 'DeleteDatabaseRequest',
    response: {
      200: t.Void(),
      480: 'InternalServerException',
      481: 'ThrottlingException',
      482: 'ResourceNotFoundException',
      483: 'ValidationException',
      484: 'AccessDeniedException',
      485: 'InvalidEndpointException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a given Timestream database. <i>This is an irreversible operation. After a database is deleted, the time-series data from its tables cannot be recovered.</i> </p> <note> <p>All tables in the database must be deleted first, or a ValidationException error will be thrown. </p> <p>Due to the nature of distributed retries, the operation can return either success or a ResourceNotFoundException. Clients should consider them equivalent.</p> </note> <p>See <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.delete-db.html">code sample</a> for details.</p>',
      operationId: 'DeleteDatabase',
    },
  })
