import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeleteTableRequestSchema,
  InternalServerExceptionSchema,
  InvalidEndpointExceptionSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTimestream20181101DeletetableModel } from './model'

export const xAmzTargetTimestream20181101Deletetable = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeleteTableRequest: DeleteTableRequestSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidEndpointException: InvalidEndpointExceptionSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=Timestream_20181101.DeleteTable', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTimestream20181101DeletetableModel.DeleteTableHeaders,
    body: 'DeleteTableRequest',
    response: {
      200: t.Void(),
      480: 'InternalServerException',
      481: 'ThrottlingException',
      482: 'ValidationException',
      483: 'ResourceNotFoundException',
      484: 'AccessDeniedException',
      485: 'InvalidEndpointException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes a given Timestream table. This is an irreversible operation. After a Timestream database table is deleted, the time-series data stored in the table cannot be recovered. </p> <note> <p>Due to the nature of distributed retries, the operation can return either success or a ResourceNotFoundException. Clients should consider them equivalent.</p> </note> <p>See <a href="https://docs.aws.amazon.com/timestream/latest/developerguide/code-samples.delete-table.html">code sample</a> for details.</p>',
      operationId: 'DeleteTable',
    },
  })
