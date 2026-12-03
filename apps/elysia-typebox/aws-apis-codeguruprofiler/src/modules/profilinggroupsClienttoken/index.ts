import { Elysia } from 'elysia'
import {
  AgentOrchestrationConfigSchema,
  AggregatedProfileTimeSchema,
  AggregationPeriodSchema,
  BooleanSchema,
  ComputePlatformSchema,
  ConflictExceptionSchema,
  CreateProfilingGroupResponseSchema,
  InternalServerExceptionSchema,
  ProfilingGroupArnSchema,
  ProfilingGroupDescriptionSchema,
  ProfilingGroupNameSchema,
  ProfilingStatusSchema,
  ServiceQuotaExceededExceptionSchema,
  StringSchema,
  TagsMapSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ProfilinggroupsClienttokenModel } from './model'

export const profilinggroupsClienttoken = new Elysia()
  .model({
    AgentOrchestrationConfig: AgentOrchestrationConfigSchema,
    AggregatedProfileTime: AggregatedProfileTimeSchema,
    AggregationPeriod: AggregationPeriodSchema,
    Boolean: BooleanSchema,
    ComputePlatform: ComputePlatformSchema,
    ConflictException: ConflictExceptionSchema,
    CreateProfilingGroupResponse: CreateProfilingGroupResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    ProfilingGroupArn: ProfilingGroupArnSchema,
    ProfilingGroupDescription: ProfilingGroupDescriptionSchema,
    ProfilingGroupName: ProfilingGroupNameSchema,
    ProfilingStatus: ProfilingStatusSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    String: StringSchema,
    TagsMap: TagsMapSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/profilingGroups#clientToken', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ProfilinggroupsClienttokenModel.CreateProfilingGroupQuery,
    headers: ProfilinggroupsClienttokenModel.CreateProfilingGroupHeaders,
    body: ProfilinggroupsClienttokenModel.CreateProfilingGroupBody,
    response: {
      201: 'CreateProfilingGroupResponse',
      480: 'ServiceQuotaExceededException',
      481: 'InternalServerException',
      482: 'ConflictException',
      483: 'ValidationException',
      484: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description: 'Creates a profiling group.',
      operationId: 'CreateProfilingGroup',
    },
  })
