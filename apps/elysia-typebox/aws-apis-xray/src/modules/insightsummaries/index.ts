import { Elysia } from 'elysia'
import {
  AnomalousServiceSchema,
  AnomalousServiceListSchema,
  GetInsightSummariesResultSchema,
  GroupARNSchema,
  GroupNameSchema,
  InsightCategorySchema,
  InsightCategoryListSchema,
  InsightIdSchema,
  InsightStateSchema,
  InsightSummarySchema,
  InsightSummaryListSchema,
  InsightSummaryTextSchema,
  InvalidRequestExceptionSchema,
  NullableLongSchema,
  RequestImpactStatisticsSchema,
  ServiceIdSchema,
  ServiceNamesSchema,
  StringSchema,
  ThrottledExceptionSchema,
  TimestampSchema,
  TokenSchema,
} from '../../components/schemas'
import { InsightsummariesModel } from './model'

export const insightsummaries = new Elysia()
  .model({
    AnomalousService: AnomalousServiceSchema,
    AnomalousServiceList: AnomalousServiceListSchema,
    GetInsightSummariesResult: GetInsightSummariesResultSchema,
    GroupARN: GroupARNSchema,
    GroupName: GroupNameSchema,
    InsightCategory: InsightCategorySchema,
    InsightCategoryList: InsightCategoryListSchema,
    InsightId: InsightIdSchema,
    InsightState: InsightStateSchema,
    InsightSummary: InsightSummarySchema,
    InsightSummaryList: InsightSummaryListSchema,
    InsightSummaryText: InsightSummaryTextSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NullableLong: NullableLongSchema,
    RequestImpactStatistics: RequestImpactStatisticsSchema,
    ServiceId: ServiceIdSchema,
    ServiceNames: ServiceNamesSchema,
    String: StringSchema,
    ThrottledException: ThrottledExceptionSchema,
    Timestamp: TimestampSchema,
    Token: TokenSchema,
  })
  .post('/InsightSummaries', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: InsightsummariesModel.GetInsightSummariesQuery,
    headers: InsightsummariesModel.GetInsightSummariesHeaders,
    body: InsightsummariesModel.GetInsightSummariesBody,
    response: {
      200: 'GetInsightSummariesResult',
      480: 'InvalidRequestException',
      481: 'ThrottledException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves the summaries of all insights in the specified group matching the provided filter values.',
      operationId: 'GetInsightSummaries',
    },
  })
