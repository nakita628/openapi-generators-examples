import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  DeleteWorkflowRequestSchema,
  DeleteWorkflowResponseSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueDeleteworkflowModel } from './model'

export const xAmzTargetAwsglueDeleteworkflow = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteWorkflowRequest: DeleteWorkflowRequestSchema,
    DeleteWorkflowResponse: DeleteWorkflowResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.DeleteWorkflow', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueDeleteworkflowModel.DeleteWorkflowHeaders,
    body: 'DeleteWorkflowRequest',
    response: {
      200: 'DeleteWorkflowResponse',
      480: 'InvalidInputException',
      481: 'InternalServiceException',
      482: 'OperationTimeoutException',
      483: 'ConcurrentModificationException',
    },
    detail: { tags: [], description: 'Deletes a workflow.', operationId: 'DeleteWorkflow' },
  })
