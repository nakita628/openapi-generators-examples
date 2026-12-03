import { Elysia } from 'elysia'
import {
  GetInsightImpactGraphResultSchema,
  InsightIdSchema,
  InsightImpactGraphEdgeSchema,
  InsightImpactGraphEdgeListSchema,
  InsightImpactGraphServiceSchema,
  InsightImpactGraphServiceListSchema,
  InvalidRequestExceptionSchema,
  NullableIntegerSchema,
  ServiceNamesSchema,
  StringSchema,
  ThrottledExceptionSchema,
  TimestampSchema,
  TokenSchema,
} from '../../components/schemas'
import { InsightimpactgraphModel } from './model'

export const insightimpactgraph = new Elysia()
  .model({
    GetInsightImpactGraphResult: GetInsightImpactGraphResultSchema,
    InsightId: InsightIdSchema,
    InsightImpactGraphEdge: InsightImpactGraphEdgeSchema,
    InsightImpactGraphEdgeList: InsightImpactGraphEdgeListSchema,
    InsightImpactGraphService: InsightImpactGraphServiceSchema,
    InsightImpactGraphServiceList: InsightImpactGraphServiceListSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NullableInteger: NullableIntegerSchema,
    ServiceNames: ServiceNamesSchema,
    String: StringSchema,
    ThrottledException: ThrottledExceptionSchema,
    Timestamp: TimestampSchema,
    Token: TokenSchema,
  })
  .post('/InsightImpactGraph', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: InsightimpactgraphModel.GetInsightImpactGraphHeaders,
    body: InsightimpactgraphModel.GetInsightImpactGraphBody,
    response: {
      200: 'GetInsightImpactGraphResult',
      480: 'InvalidRequestException',
      481: 'ThrottledException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves a service graph structure filtered by the specified insight. The service graph is limited to only structural information. For a complete service graph, use this API with the GetServiceGraph API.',
      operationId: 'GetInsightImpactGraph',
    },
  })
