import { Elysia } from 'elysia'
import {
  AttributeMapSchema,
  AttributeValueSchema,
  DeleteSamplingRuleResultSchema,
  FixedRateSchema,
  HTTPMethodSchema,
  HostSchema,
  InvalidRequestExceptionSchema,
  PrioritySchema,
  ReservoirSizeSchema,
  ResourceARNSchema,
  RuleNameSchema,
  SamplingRuleSchema,
  SamplingRuleRecordSchema,
  ServiceNameSchema,
  ServiceTypeSchema,
  StringSchema,
  ThrottledExceptionSchema,
  TimestampSchema,
  URLPathSchema,
  VersionSchema,
} from '../../components/schemas'
import { DeletesamplingruleModel } from './model'

export const deletesamplingrule = new Elysia()
  .model({
    AttributeMap: AttributeMapSchema,
    AttributeValue: AttributeValueSchema,
    DeleteSamplingRuleResult: DeleteSamplingRuleResultSchema,
    FixedRate: FixedRateSchema,
    HTTPMethod: HTTPMethodSchema,
    Host: HostSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    Priority: PrioritySchema,
    ReservoirSize: ReservoirSizeSchema,
    ResourceARN: ResourceARNSchema,
    RuleName: RuleNameSchema,
    SamplingRule: SamplingRuleSchema,
    SamplingRuleRecord: SamplingRuleRecordSchema,
    ServiceName: ServiceNameSchema,
    ServiceType: ServiceTypeSchema,
    String: StringSchema,
    ThrottledException: ThrottledExceptionSchema,
    Timestamp: TimestampSchema,
    URLPath: URLPathSchema,
    Version: VersionSchema,
  })
  .post('/DeleteSamplingRule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeletesamplingruleModel.DeleteSamplingRuleHeaders,
    body: DeletesamplingruleModel.DeleteSamplingRuleBody,
    response: {
      200: 'DeleteSamplingRuleResult',
      480: 'InvalidRequestException',
      481: 'ThrottledException',
    },
    detail: {
      tags: [],
      description: 'Deletes a sampling rule.',
      operationId: 'DeleteSamplingRule',
    },
  })
