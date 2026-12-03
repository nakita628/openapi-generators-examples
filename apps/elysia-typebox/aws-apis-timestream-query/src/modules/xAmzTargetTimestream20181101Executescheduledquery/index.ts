import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AmazonResourceNameSchema,
  ClientTokenSchema,
  ExecuteScheduledQueryRequestSchema,
  InternalServerExceptionSchema,
  InvalidEndpointExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  TimeSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetTimestream20181101ExecutescheduledqueryModel } from './model'

export const xAmzTargetTimestream20181101Executescheduledquery = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AmazonResourceName: AmazonResourceNameSchema,
    ClientToken: ClientTokenSchema,
    ExecuteScheduledQueryRequest: ExecuteScheduledQueryRequestSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidEndpointException: InvalidEndpointExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Time: TimeSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=Timestream_20181101.ExecuteScheduledQuery', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTimestream20181101ExecutescheduledqueryModel.ExecuteScheduledQueryHeaders,
    body: 'ExecuteScheduledQueryRequest',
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
      description: ' You can use this API to run a scheduled query manually. ',
      operationId: 'ExecuteScheduledQuery',
    },
  })
