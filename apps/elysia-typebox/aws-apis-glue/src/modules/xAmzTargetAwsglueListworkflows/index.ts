import { Elysia } from 'elysia'
import {
  GenericStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  ListWorkflowsRequestSchema,
  ListWorkflowsResponseSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  PageSizeSchema,
  WorkflowNamesSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueListworkflowsModel } from './model'

export const xAmzTargetAwsglueListworkflows = new Elysia()
  .model({
    GenericString: GenericStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListWorkflowsRequest: ListWorkflowsRequestSchema,
    ListWorkflowsResponse: ListWorkflowsResponseSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    PageSize: PageSizeSchema,
    WorkflowNames: WorkflowNamesSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.ListWorkflows', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwsglueListworkflowsModel.ListWorkflowsQuery,
    headers: XAmzTargetAwsglueListworkflowsModel.ListWorkflowsHeaders,
    body: 'ListWorkflowsRequest',
    response: {
      200: 'ListWorkflowsResponse',
      480: 'InvalidInputException',
      481: 'InternalServiceException',
      482: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description: 'Lists names of workflows created in the account.',
      operationId: 'ListWorkflows',
    },
  })
