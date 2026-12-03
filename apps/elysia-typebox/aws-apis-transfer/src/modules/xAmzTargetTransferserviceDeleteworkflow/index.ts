import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeleteWorkflowRequestSchema,
  InternalServiceErrorSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceUnavailableExceptionSchema,
  WorkflowIdSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceDeleteworkflowModel } from './model'

export const xAmzTargetTransferserviceDeleteworkflow = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeleteWorkflowRequest: DeleteWorkflowRequestSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    WorkflowId: WorkflowIdSchema,
  })
  .post('/#X-Amz-Target=TransferService.DeleteWorkflow', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetTransferserviceDeleteworkflowModel.DeleteWorkflowHeaders,
    body: 'DeleteWorkflowRequest',
    response: {
      200: t.Void(),
      480: 'AccessDeniedException',
      481: 'ServiceUnavailableException',
      482: 'InternalServiceError',
      483: 'InvalidRequestException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Deletes the specified workflow.',
      operationId: 'DeleteWorkflow',
    },
  })
