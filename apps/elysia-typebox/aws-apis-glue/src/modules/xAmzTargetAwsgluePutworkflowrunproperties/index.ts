import { Elysia } from 'elysia'
import {
  AlreadyExistsExceptionSchema,
  ConcurrentModificationExceptionSchema,
  EntityNotFoundExceptionSchema,
  GenericStringSchema,
  IdStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  PutWorkflowRunPropertiesRequestSchema,
  PutWorkflowRunPropertiesResponseSchema,
  ResourceNumberLimitExceededExceptionSchema,
  WorkflowRunPropertiesSchema,
} from '../../components/schemas'
import { XAmzTargetAwsgluePutworkflowrunpropertiesModel } from './model'

export const xAmzTargetAwsgluePutworkflowrunproperties = new Elysia()
  .model({
    AlreadyExistsException: AlreadyExistsExceptionSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GenericString: GenericStringSchema,
    IdString: IdStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    PutWorkflowRunPropertiesRequest: PutWorkflowRunPropertiesRequestSchema,
    PutWorkflowRunPropertiesResponse: PutWorkflowRunPropertiesResponseSchema,
    ResourceNumberLimitExceededException: ResourceNumberLimitExceededExceptionSchema,
    WorkflowRunProperties: WorkflowRunPropertiesSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.PutWorkflowRunProperties', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsgluePutworkflowrunpropertiesModel.PutWorkflowRunPropertiesHeaders,
    body: 'PutWorkflowRunPropertiesRequest',
    response: {
      200: 'PutWorkflowRunPropertiesResponse',
      480: 'AlreadyExistsException',
      481: 'EntityNotFoundException',
      482: 'InvalidInputException',
      483: 'InternalServiceException',
      484: 'OperationTimeoutException',
      485: 'ResourceNumberLimitExceededException',
      486: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description:
        'Puts the specified workflow run properties for the given workflow run. If a property already exists for the specified run, then it overrides the value otherwise adds the property to existing properties.',
      operationId: 'PutWorkflowRunProperties',
    },
  })
