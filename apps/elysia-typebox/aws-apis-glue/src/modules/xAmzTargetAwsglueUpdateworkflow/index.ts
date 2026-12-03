import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  EntityNotFoundExceptionSchema,
  GenericStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  NullableIntegerSchema,
  OperationTimeoutExceptionSchema,
  UpdateWorkflowRequestSchema,
  UpdateWorkflowResponseSchema,
  WorkflowRunPropertiesSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueUpdateworkflowModel } from './model'

export const xAmzTargetAwsglueUpdateworkflow = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GenericString: GenericStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    NullableInteger: NullableIntegerSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    UpdateWorkflowRequest: UpdateWorkflowRequestSchema,
    UpdateWorkflowResponse: UpdateWorkflowResponseSchema,
    WorkflowRunProperties: WorkflowRunPropertiesSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.UpdateWorkflow', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueUpdateworkflowModel.UpdateWorkflowHeaders,
    body: 'UpdateWorkflowRequest',
    response: {
      200: 'UpdateWorkflowResponse',
      480: 'InvalidInputException',
      481: 'EntityNotFoundException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
      484: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description: 'Updates an existing workflow.',
      operationId: 'UpdateWorkflow',
    },
  })
