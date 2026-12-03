import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConcurrentModificationExceptionSchema,
  IllegalSessionStateExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  OrchestrationNameStringSchema,
  StopSessionRequestSchema,
  StopSessionResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueStopsessionModel } from './model'

export const xAmzTargetAwsglueStopsession = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    IllegalSessionStateException: IllegalSessionStateExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    OrchestrationNameString: OrchestrationNameStringSchema,
    StopSessionRequest: StopSessionRequestSchema,
    StopSessionResponse: StopSessionResponseSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.StopSession', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueStopsessionModel.StopSessionHeaders,
    body: 'StopSessionRequest',
    response: {
      200: 'StopSessionResponse',
      480: 'AccessDeniedException',
      481: 'InternalServiceException',
      482: 'OperationTimeoutException',
      483: 'InvalidInputException',
      484: 'IllegalSessionStateException',
      485: 'ConcurrentModificationException',
    },
    detail: { tags: [], description: 'Stops the session.', operationId: 'StopSession' },
  })
