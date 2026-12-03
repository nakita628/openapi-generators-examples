import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AmazonResourceNameSchema,
  InternalServerExceptionSchema,
  InvalidEndpointExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ScheduledQueryStateSchema,
  ThrottlingExceptionSchema,
  UpdateScheduledQueryRequestSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTimestream20181101UpdatescheduledqueryModel } from './model'

export const xAmzTargetTimestream20181101Updatescheduledquery = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AmazonResourceName: AmazonResourceNameSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidEndpointException: InvalidEndpointExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ScheduledQueryState: ScheduledQueryStateSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateScheduledQueryRequest: UpdateScheduledQueryRequestSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=Timestream_20181101.UpdateScheduledQuery', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTimestream20181101UpdatescheduledqueryModel.UpdateScheduledQueryHeaders,
    body: 'UpdateScheduledQueryRequest',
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
      description: 'Update a scheduled query.',
      operationId: 'UpdateScheduledQuery',
    },
  })
