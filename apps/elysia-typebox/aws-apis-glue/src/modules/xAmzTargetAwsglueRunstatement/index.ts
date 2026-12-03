import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  EntityNotFoundExceptionSchema,
  IllegalSessionStateExceptionSchema,
  IntegerValueSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  OrchestrationNameStringSchema,
  OrchestrationStatementCodeStringSchema,
  ResourceNumberLimitExceededExceptionSchema,
  RunStatementRequestSchema,
  RunStatementResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueRunstatementModel } from './model'

export const xAmzTargetAwsglueRunstatement = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    IllegalSessionStateException: IllegalSessionStateExceptionSchema,
    IntegerValue: IntegerValueSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    OrchestrationNameString: OrchestrationNameStringSchema,
    OrchestrationStatementCodeString: OrchestrationStatementCodeStringSchema,
    ResourceNumberLimitExceededException: ResourceNumberLimitExceededExceptionSchema,
    RunStatementRequest: RunStatementRequestSchema,
    RunStatementResponse: RunStatementResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.RunStatement', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueRunstatementModel.RunStatementHeaders,
    body: 'RunStatementRequest',
    response: {
      200: 'RunStatementResponse',
      480: 'EntityNotFoundException',
      481: 'AccessDeniedException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
      484: 'InvalidInputException',
      485: 'ValidationException',
      486: 'ResourceNumberLimitExceededException',
      487: 'IllegalSessionStateException',
    },
    detail: { tags: [], description: 'Executes the statement.', operationId: 'RunStatement' },
  })
