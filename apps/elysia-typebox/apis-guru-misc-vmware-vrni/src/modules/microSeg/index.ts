import { Elysia, t } from 'elysia'
import {
  ApiErrorSchema,
  EntityTypeSchema,
  ErrorDetailSchema,
  MicroSecGroupSchema,
  RecommendedRuleSchema,
  RecommendedRulesSchema,
  RecommendedRulesRequestSchema,
  ReferenceSchema,
  SimplePortRangeSchema,
  TimeRangeSchema,
} from '../../components/schemas'
import { MicroSegModel } from './model'

export const microSeg = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    EntityType: EntityTypeSchema,
    ErrorDetail: ErrorDetailSchema,
    MicroSecGroup: MicroSecGroupSchema,
    RecommendedRule: RecommendedRuleSchema,
    RecommendedRules: RecommendedRulesSchema,
    RecommendedRulesRequest: RecommendedRulesRequestSchema,
    Reference: ReferenceSchema,
    SimplePortRange: SimplePortRangeSchema,
    TimeRange: TimeRangeSchema,
  })
  .post('/micro-seg/recommended-rules', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RecommendedRulesRequest',
    response: { 200: 'RecommendedRules', 400: 'ApiError', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Microsegmentation'],
      summary: 'Get logical recommended rules',
      description:
        'Get recommended firewall rules based on the flow data gathered by vRealize Network Insight.\nThis API provides service to retrieve recommended rules based on flow traffic that is observed between\ntwo groups OR for a single group based on all the inbound and outboud traffic for that group.\nIn case two groups are provided, both the groups should be of same type.\nCurrently supported groups are Application, Tier, NSXSecurityGroup, EC2SecurityGroup.',
      operationId: 'listRecommendedRules',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/micro-seg/recommended-rules/nsx', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RecommendedRulesRequest',
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Microsegmentation'],
      summary: 'Export recommended rules for NSX-V',
      description:
        'Export recommended firewall rules based on the flow data gathered by vRealize Network Insight in NSX-V compatible\nformat',
      operationId: 'exportNsxRecommendedRules',
      security: [{ ApiKeyAuth: [] }],
    },
  })
