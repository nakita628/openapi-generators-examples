import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CallbackTokenSchema,
  CustomStepStatusSchema,
  ExecutionIdSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SendWorkflowStepStateRequestSchema,
  SendWorkflowStepStateResponseSchema,
  ServiceUnavailableExceptionSchema,
  ThrottlingExceptionSchema,
  WorkflowIdSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceSendworkflowstepstateModel } from './model'

export const xAmzTargetTransferserviceSendworkflowstepstate = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CallbackToken: CallbackTokenSchema,
    CustomStepStatus: CustomStepStatusSchema,
    ExecutionId: ExecutionIdSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SendWorkflowStepStateRequest: SendWorkflowStepStateRequestSchema,
    SendWorkflowStepStateResponse: SendWorkflowStepStateResponseSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    WorkflowId: WorkflowIdSchema,
  })
  .post('/#X-Amz-Target=TransferService.SendWorkflowStepState', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTransferserviceSendworkflowstepstateModel.SendWorkflowStepStateHeaders,
    body: 'SendWorkflowStepStateRequest',
    response: {
      200: 'SendWorkflowStepStateResponse',
      480: 'AccessDeniedException',
      481: 'ServiceUnavailableException',
      482: 'InternalServiceError',
      483: 'InvalidRequestException',
      484: 'ResourceNotFoundException',
      485: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        '<p>Sends a callback for asynchronous custom steps.</p> <p> The <code>ExecutionId</code>, <code>WorkflowId</code>, and <code>Token</code> are passed to the target resource during execution of a custom step of a workflow. You must include those with their callback as well as providing a status. </p>',
      operationId: 'SendWorkflowStepState',
    },
  })
