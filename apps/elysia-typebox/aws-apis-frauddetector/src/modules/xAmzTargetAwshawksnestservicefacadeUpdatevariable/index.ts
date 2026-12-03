import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateVariableRequestSchema,
  UpdateVariableResultSchema,
  ValidationExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeUpdatevariableModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeUpdatevariable = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateVariableRequest: UpdateVariableRequestSchema,
    UpdateVariableResult: UpdateVariableResultSchema,
    ValidationException: ValidationExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateVariable', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwshawksnestservicefacadeUpdatevariableModel.UpdateVariableHeaders,
    body: 'UpdateVariableRequest',
    response: {
      200: 'UpdateVariableResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
      485: 'ConflictException',
    },
    detail: { tags: [], description: 'Updates a variable.', operationId: 'UpdateVariable' },
  })
