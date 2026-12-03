import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConcurrentModificationExceptionSchema,
  DeleteSessionRequestSchema,
  DeleteSessionResponseSchema,
  IllegalSessionStateExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  OrchestrationNameStringSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueDeletesessionModel } from './model'

export const xAmzTargetAwsglueDeletesession = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteSessionRequest: DeleteSessionRequestSchema,
    DeleteSessionResponse: DeleteSessionResponseSchema,
    IllegalSessionStateException: IllegalSessionStateExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    OrchestrationNameString: OrchestrationNameStringSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.DeleteSession', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueDeletesessionModel.DeleteSessionHeaders,
    body: 'DeleteSessionRequest',
    response: {
      200: 'DeleteSessionResponse',
      480: 'AccessDeniedException',
      481: 'InternalServiceException',
      482: 'OperationTimeoutException',
      483: 'InvalidInputException',
      484: 'IllegalSessionStateException',
      485: 'ConcurrentModificationException',
    },
    detail: { tags: [], description: 'Deletes the session.', operationId: 'DeleteSession' },
  })
