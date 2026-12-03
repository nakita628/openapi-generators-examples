import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AgentHealthSchema,
  AgentIdSchema,
  AgentPreviewSchema,
  AgentPreviewListSchema,
  AgentVersionSchema,
  ArnSchema,
  AutoScalingGroupSchema,
  HostnameSchema,
  InternalExceptionSchema,
  InvalidCrossAccountRoleExceptionSchema,
  InvalidInputExceptionSchema,
  Ipv4AddressSchema,
  KernelVersionSchema,
  NoSuchEntityExceptionSchema,
  OperatingSystemSchema,
  PaginationTokenSchema,
  PreviewAgentsMaxResultsSchema,
  PreviewAgentsRequestSchema,
  PreviewAgentsResponseSchema,
} from '../../components/schemas'
import { XAmzTargetInspectorservicePreviewagentsModel } from './model'

export const xAmzTargetInspectorservicePreviewagents = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AgentHealth: AgentHealthSchema,
    AgentId: AgentIdSchema,
    AgentPreview: AgentPreviewSchema,
    AgentPreviewList: AgentPreviewListSchema,
    AgentVersion: AgentVersionSchema,
    Arn: ArnSchema,
    AutoScalingGroup: AutoScalingGroupSchema,
    Hostname: HostnameSchema,
    InternalException: InternalExceptionSchema,
    InvalidCrossAccountRoleException: InvalidCrossAccountRoleExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    Ipv4Address: Ipv4AddressSchema,
    KernelVersion: KernelVersionSchema,
    NoSuchEntityException: NoSuchEntityExceptionSchema,
    OperatingSystem: OperatingSystemSchema,
    PaginationToken: PaginationTokenSchema,
    PreviewAgentsMaxResults: PreviewAgentsMaxResultsSchema,
    PreviewAgentsRequest: PreviewAgentsRequestSchema,
    PreviewAgentsResponse: PreviewAgentsResponseSchema,
  })
  .post('/#X-Amz-Target=InspectorService.PreviewAgents', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetInspectorservicePreviewagentsModel.PreviewAgentsQuery,
    headers: XAmzTargetInspectorservicePreviewagentsModel.PreviewAgentsHeaders,
    body: 'PreviewAgentsRequest',
    response: {
      200: 'PreviewAgentsResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'AccessDeniedException',
      483: 'NoSuchEntityException',
      484: 'InvalidCrossAccountRoleException',
    },
    detail: {
      tags: [],
      description:
        'Previews the agents installed on the EC2 instances that are part of the specified assessment target.',
      operationId: 'PreviewAgents',
    },
  })
