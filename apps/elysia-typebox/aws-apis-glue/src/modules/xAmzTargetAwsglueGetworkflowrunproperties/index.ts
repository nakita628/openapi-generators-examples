import { Elysia } from 'elysia'
import {
  EntityNotFoundExceptionSchema,
  GenericStringSchema,
  GetWorkflowRunPropertiesRequestSchema,
  GetWorkflowRunPropertiesResponseSchema,
  IdStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  WorkflowRunPropertiesSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueGetworkflowrunpropertiesModel } from './model'

export const xAmzTargetAwsglueGetworkflowrunproperties = new Elysia()
  .model({
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GenericString: GenericStringSchema,
    GetWorkflowRunPropertiesRequest: GetWorkflowRunPropertiesRequestSchema,
    GetWorkflowRunPropertiesResponse: GetWorkflowRunPropertiesResponseSchema,
    IdString: IdStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    WorkflowRunProperties: WorkflowRunPropertiesSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.GetWorkflowRunProperties', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueGetworkflowrunpropertiesModel.GetWorkflowRunPropertiesHeaders,
    body: 'GetWorkflowRunPropertiesRequest',
    response: {
      200: 'GetWorkflowRunPropertiesResponse',
      480: 'InvalidInputException',
      481: 'EntityNotFoundException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description: 'Retrieves the workflow run properties which were set during the run.',
      operationId: 'GetWorkflowRunProperties',
    },
  })
