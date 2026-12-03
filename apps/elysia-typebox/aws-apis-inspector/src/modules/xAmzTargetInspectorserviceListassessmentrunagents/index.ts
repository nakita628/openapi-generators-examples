import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AgentFilterSchema,
  AgentHealthSchema,
  AgentHealthCodeSchema,
  AgentHealthCodeListSchema,
  AgentHealthListSchema,
  AgentIdSchema,
  ArnSchema,
  AssessmentRunAgentSchema,
  AssessmentRunAgentListSchema,
  AutoScalingGroupSchema,
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  ListAssessmentRunAgentsRequestSchema,
  ListAssessmentRunAgentsResponseSchema,
  ListMaxResultsSchema,
  LongSchema,
  MessageSchema,
  MessageTypeSchema,
  NoSuchEntityExceptionSchema,
  PaginationTokenSchema,
  TelemetryMetadataSchema,
  TelemetryMetadataListSchema,
} from '../../components/schemas'
import { XAmzTargetInspectorserviceListassessmentrunagentsModel } from './model'

export const xAmzTargetInspectorserviceListassessmentrunagents = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AgentFilter: AgentFilterSchema,
    AgentHealth: AgentHealthSchema,
    AgentHealthCode: AgentHealthCodeSchema,
    AgentHealthCodeList: AgentHealthCodeListSchema,
    AgentHealthList: AgentHealthListSchema,
    AgentId: AgentIdSchema,
    Arn: ArnSchema,
    AssessmentRunAgent: AssessmentRunAgentSchema,
    AssessmentRunAgentList: AssessmentRunAgentListSchema,
    AutoScalingGroup: AutoScalingGroupSchema,
    InternalException: InternalExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListAssessmentRunAgentsRequest: ListAssessmentRunAgentsRequestSchema,
    ListAssessmentRunAgentsResponse: ListAssessmentRunAgentsResponseSchema,
    ListMaxResults: ListMaxResultsSchema,
    Long: LongSchema,
    Message: MessageSchema,
    MessageType: MessageTypeSchema,
    NoSuchEntityException: NoSuchEntityExceptionSchema,
    PaginationToken: PaginationTokenSchema,
    TelemetryMetadata: TelemetryMetadataSchema,
    TelemetryMetadataList: TelemetryMetadataListSchema,
  })
  .post(
    '/#X-Amz-Target=InspectorService.ListAssessmentRunAgents',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetInspectorserviceListassessmentrunagentsModel.ListAssessmentRunAgentsQuery,
      headers:
        XAmzTargetInspectorserviceListassessmentrunagentsModel.ListAssessmentRunAgentsHeaders,
      body: 'ListAssessmentRunAgentsRequest',
      response: {
        200: 'ListAssessmentRunAgentsResponse',
        480: 'InternalException',
        481: 'InvalidInputException',
        482: 'AccessDeniedException',
        483: 'NoSuchEntityException',
      },
      detail: {
        tags: [],
        description:
          'Lists the agents of the assessment runs that are specified by the ARNs of the assessment runs.',
        operationId: 'ListAssessmentRunAgents',
      },
    },
  )
