import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateEventLabelRequestSchema,
  UpdateEventLabelResultSchema,
  ValidationExceptionSchema,
  IdentifierSchema,
  UtcTimestampISO8601Schema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeUpdateeventlabelModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeUpdateeventlabel = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateEventLabelRequest: UpdateEventLabelRequestSchema,
    UpdateEventLabelResult: UpdateEventLabelResultSchema,
    ValidationException: ValidationExceptionSchema,
    Identifier: IdentifierSchema,
    UtcTimestampISO8601: UtcTimestampISO8601Schema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateEventLabel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwshawksnestservicefacadeUpdateeventlabelModel.UpdateEventLabelHeaders,
    body: 'UpdateEventLabelRequest',
    response: {
      200: 'UpdateEventLabelResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
      485: 'ConflictException',
    },
    detail: {
      tags: [],
      description: 'Updates the specified event with a new label.',
      operationId: 'UpdateEventLabel',
    },
  })
