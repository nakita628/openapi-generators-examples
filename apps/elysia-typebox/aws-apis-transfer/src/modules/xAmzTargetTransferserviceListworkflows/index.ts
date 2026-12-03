import { Elysia } from 'elysia'
import {
  ArnSchema,
  InternalServiceErrorSchema,
  InvalidNextTokenExceptionSchema,
  InvalidRequestExceptionSchema,
  ListWorkflowsRequestSchema,
  ListWorkflowsResponseSchema,
  ListedWorkflowSchema,
  ListedWorkflowsSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ServiceUnavailableExceptionSchema,
  WorkflowDescriptionSchema,
  WorkflowIdSchema,
} from '../../components/schemas'
import { XAmzTargetTransferserviceListworkflowsModel } from './model'

export const xAmzTargetTransferserviceListworkflows = new Elysia()
  .model({
    Arn: ArnSchema,
    InternalServiceError: InternalServiceErrorSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListWorkflowsRequest: ListWorkflowsRequestSchema,
    ListWorkflowsResponse: ListWorkflowsResponseSchema,
    ListedWorkflow: ListedWorkflowSchema,
    ListedWorkflows: ListedWorkflowsSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    WorkflowDescription: WorkflowDescriptionSchema,
    WorkflowId: WorkflowIdSchema,
  })
  .post('/#X-Amz-Target=TransferService.ListWorkflows', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetTransferserviceListworkflowsModel.ListWorkflowsQuery,
    headers: XAmzTargetTransferserviceListworkflowsModel.ListWorkflowsHeaders,
    body: 'ListWorkflowsRequest',
    response: {
      200: 'ListWorkflowsResponse',
      480: 'ServiceUnavailableException',
      481: 'InternalServiceError',
      482: 'InvalidNextTokenException',
      483: 'InvalidRequestException',
    },
    detail: { tags: [], description: 'Lists all of your workflows.', operationId: 'ListWorkflows' },
  })
