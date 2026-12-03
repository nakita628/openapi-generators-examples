import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AsyncJobStatusSchema,
  GetDeleteEventsByEventTypeStatusRequestSchema,
  GetDeleteEventsByEventTypeStatusResultSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  IdentifierSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeGetdeleteeventsbyeventtypestatusModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeGetdeleteeventsbyeventtypestatus = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AsyncJobStatus: AsyncJobStatusSchema,
    GetDeleteEventsByEventTypeStatusRequest: GetDeleteEventsByEventTypeStatusRequestSchema,
    GetDeleteEventsByEventTypeStatusResult: GetDeleteEventsByEventTypeStatusResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    Identifier: IdentifierSchema,
  })
  .post(
    '/#X-Amz-Target=AWSHawksNestServiceFacade.GetDeleteEventsByEventTypeStatus',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwshawksnestservicefacadeGetdeleteeventsbyeventtypestatusModel.GetDeleteEventsByEventTypeStatusHeaders,
      body: 'GetDeleteEventsByEventTypeStatusRequest',
      response: {
        200: 'GetDeleteEventsByEventTypeStatusResult',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'InternalServerException',
        483: 'ThrottlingException',
        484: 'AccessDeniedException',
      },
      detail: {
        tags: [],
        description: 'Retrieves the status of a <code>DeleteEventsByEventType</code> action.',
        operationId: 'GetDeleteEventsByEventTypeStatus',
      },
    },
  )
