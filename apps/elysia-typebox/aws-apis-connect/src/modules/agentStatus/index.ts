import { Elysia, t } from 'elysia'
import {
  ARNSchema,
  AgentStatusSchema,
  AgentStatusDescriptionSchema,
  AgentStatusIdSchema,
  AgentStatusNameSchema,
  AgentStatusOrderNumberSchema,
  AgentStatusStateSchema,
  AgentStatusSummarySchema,
  AgentStatusSummaryListSchema,
  AgentStatusTypeSchema,
  CreateAgentStatusResponseSchema,
  DescribeAgentStatusResponseSchema,
  DuplicateResourceExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidParameterExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  ListAgentStatusResponseSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  TagMapSchema,
  TagValueSchema,
  ThrottlingExceptionSchema,
} from '../../components/schemas'
import { AgentStatusModel } from './model'

export const agentStatus = new Elysia()
  .model({
    ARN: ARNSchema,
    AgentStatus: AgentStatusSchema,
    AgentStatusDescription: AgentStatusDescriptionSchema,
    AgentStatusId: AgentStatusIdSchema,
    AgentStatusName: AgentStatusNameSchema,
    AgentStatusOrderNumber: AgentStatusOrderNumberSchema,
    AgentStatusState: AgentStatusStateSchema,
    AgentStatusSummary: AgentStatusSummarySchema,
    AgentStatusSummaryList: AgentStatusSummaryListSchema,
    AgentStatusType: AgentStatusTypeSchema,
    CreateAgentStatusResponse: CreateAgentStatusResponseSchema,
    DescribeAgentStatusResponse: DescribeAgentStatusResponseSchema,
    DuplicateResourceException: DuplicateResourceExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListAgentStatusResponse: ListAgentStatusResponseSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    ThrottlingException: ThrottlingExceptionSchema,
  })
  .get('/agent-status/:InstanceId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: AgentStatusModel.ListAgentStatusesParams,
    query: AgentStatusModel.ListAgentStatusesQuery,
    headers: AgentStatusModel.ListAgentStatusesHeaders,
    response: {
      200: 'ListAgentStatusResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Lists agent statuses.</p>',
      operationId: 'ListAgentStatuses',
    },
  })
  .put('/agent-status/:InstanceId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AgentStatusModel.CreateAgentStatusParams,
    headers: AgentStatusModel.CreateAgentStatusHeaders,
    body: AgentStatusModel.CreateAgentStatusBody,
    response: {
      200: 'CreateAgentStatusResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'DuplicateResourceException',
      483: 'ResourceNotFoundException',
      484: 'LimitExceededException',
      485: 'ThrottlingException',
      486: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Creates an agent status for the specified Amazon Connect instance.</p>',
      operationId: 'CreateAgentStatus',
    },
  })
  .get('/agent-status/:InstanceId/:AgentStatusId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AgentStatusModel.DescribeAgentStatusParams,
    headers: AgentStatusModel.DescribeAgentStatusHeaders,
    response: {
      200: 'DescribeAgentStatusResponse',
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'ResourceNotFoundException',
      483: 'ThrottlingException',
      484: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Describes an agent status.</p>',
      operationId: 'DescribeAgentStatus',
    },
  })
  .post('/agent-status/:InstanceId/:AgentStatusId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AgentStatusModel.UpdateAgentStatusParams,
    headers: AgentStatusModel.UpdateAgentStatusHeaders,
    body: AgentStatusModel.UpdateAgentStatusBody,
    response: {
      200: t.Void(),
      480: 'InvalidRequestException',
      481: 'InvalidParameterException',
      482: 'DuplicateResourceException',
      483: 'ResourceNotFoundException',
      484: 'LimitExceededException',
      485: 'ThrottlingException',
      486: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates agent status.</p>',
      operationId: 'UpdateAgentStatus',
    },
  })
