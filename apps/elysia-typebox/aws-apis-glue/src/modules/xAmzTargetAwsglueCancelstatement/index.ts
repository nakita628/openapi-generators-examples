import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CancelStatementRequestSchema,
  CancelStatementResponseSchema,
  EntityNotFoundExceptionSchema,
  IllegalSessionStateExceptionSchema,
  IntegerValueSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  OrchestrationNameStringSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueCancelstatementModel } from './model'

export const xAmzTargetAwsglueCancelstatement = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CancelStatementRequest: CancelStatementRequestSchema,
    CancelStatementResponse: CancelStatementResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    IllegalSessionStateException: IllegalSessionStateExceptionSchema,
    IntegerValue: IntegerValueSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    OrchestrationNameString: OrchestrationNameStringSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.CancelStatement', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueCancelstatementModel.CancelStatementHeaders,
    body: 'CancelStatementRequest',
    response: {
      200: 'CancelStatementResponse',
      480: 'AccessDeniedException',
      481: 'EntityNotFoundException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
      484: 'InvalidInputException',
      485: 'IllegalSessionStateException',
    },
    detail: { tags: [], description: 'Cancels the statement.', operationId: 'CancelStatement' },
  })
