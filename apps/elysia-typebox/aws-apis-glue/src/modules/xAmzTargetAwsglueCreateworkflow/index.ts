import { Elysia } from 'elysia'
import {
  AlreadyExistsExceptionSchema,
  ConcurrentModificationExceptionSchema,
  CreateWorkflowRequestSchema,
  CreateWorkflowResponseSchema,
  GenericStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  NullableIntegerSchema,
  OperationTimeoutExceptionSchema,
  ResourceNumberLimitExceededExceptionSchema,
  TagValueSchema,
  TagsMapSchema,
  WorkflowRunPropertiesSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueCreateworkflowModel } from './model'

export const xAmzTargetAwsglueCreateworkflow = new Elysia()
  .model({
    AlreadyExistsException: AlreadyExistsExceptionSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    CreateWorkflowRequest: CreateWorkflowRequestSchema,
    CreateWorkflowResponse: CreateWorkflowResponseSchema,
    GenericString: GenericStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    NullableInteger: NullableIntegerSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    ResourceNumberLimitExceededException: ResourceNumberLimitExceededExceptionSchema,
    TagValue: TagValueSchema,
    TagsMap: TagsMapSchema,
    WorkflowRunProperties: WorkflowRunPropertiesSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.CreateWorkflow', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueCreateworkflowModel.CreateWorkflowHeaders,
    body: 'CreateWorkflowRequest',
    response: {
      200: 'CreateWorkflowResponse',
      480: 'AlreadyExistsException',
      481: 'InvalidInputException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
      484: 'ResourceNumberLimitExceededException',
      485: 'ConcurrentModificationException',
    },
    detail: { tags: [], description: 'Creates a new workflow.', operationId: 'CreateWorkflow' },
  })
