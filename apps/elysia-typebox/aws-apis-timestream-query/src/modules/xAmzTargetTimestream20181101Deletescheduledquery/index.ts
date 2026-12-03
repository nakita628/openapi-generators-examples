import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AmazonResourceNameSchema,
  DeleteScheduledQueryRequestSchema,
  InternalServerExceptionSchema,
  InvalidEndpointExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTimestream20181101DeletescheduledqueryModel } from './model'

export const xAmzTargetTimestream20181101Deletescheduledquery = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AmazonResourceName: AmazonResourceNameSchema,
    DeleteScheduledQueryRequest: DeleteScheduledQueryRequestSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidEndpointException: InvalidEndpointExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=Timestream_20181101.DeleteScheduledQuery', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTimestream20181101DeletescheduledqueryModel.DeleteScheduledQueryHeaders,
    body: 'DeleteScheduledQueryRequest',
    response: {
      200: t.Void(),
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'ValidationException',
      485: 'InvalidEndpointException',
    },
    detail: {
      tags: [],
      description: 'Deletes a given scheduled query. This is an irreversible operation. ',
      operationId: 'DeleteScheduledQuery',
    },
  })
