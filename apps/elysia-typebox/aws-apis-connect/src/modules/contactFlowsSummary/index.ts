import { Elysia } from 'elysia'
import {
  ARNSchema,
  ContactFlowIdSchema,
  ContactFlowNameSchema,
  ContactFlowStateSchema,
  ContactFlowSummarySchema,
  ContactFlowSummaryListSchema,
  ContactFlowTypeSchema,
  InternalServiceExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  ListContactFlowsResponseSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { ContactFlowsSummaryModel } from './model'

export const contactFlowsSummary = new Elysia()
  .model({
    ARN: ARNSchema,
    ContactFlowId: ContactFlowIdSchema,
    ContactFlowName: ContactFlowNameSchema,
    ContactFlowState: ContactFlowStateSchema,
    ContactFlowSummary: ContactFlowSummarySchema,
    ContactFlowSummaryList: ContactFlowSummaryListSchema,
    ContactFlowType: ContactFlowTypeSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListContactFlowsResponse: ListContactFlowsResponseSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .get('/contact-flows-summary/:InstanceId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ContactFlowsSummaryModel.ListContactFlowsParams,
    query: ContactFlowsSummaryModel.ListContactFlowsQuery,
    headers: ContactFlowsSummaryModel.ListContactFlowsHeaders,
    response: {
      200: 'ListContactFlowsResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Provides information about the flows for the specified Amazon Connect instance.</p> <p>You can also create and update flows using the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/flow-language.html">Amazon Connect Flow language</a>.</p> <p>For more information about flows, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/concepts-contact-flows.html">Flows</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
      operationId: 'ListContactFlows',
    },
  })
