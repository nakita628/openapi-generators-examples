import { Elysia } from 'elysia'
import {
  AnomalousServiceSchema,
  AnomalousServiceListSchema,
  GetInsightResultSchema,
  GroupARNSchema,
  GroupNameSchema,
  InsightSchema,
  InsightCategorySchema,
  InsightCategoryListSchema,
  InsightIdSchema,
  InsightStateSchema,
  InsightSummaryTextSchema,
  InvalidRequestExceptionSchema,
  NullableLongSchema,
  RequestImpactStatisticsSchema,
  ServiceIdSchema,
  ServiceNamesSchema,
  StringSchema,
  ThrottledExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { InsightModel } from './model'

export const insight = new Elysia()
  .model({
    AnomalousService: AnomalousServiceSchema,
    AnomalousServiceList: AnomalousServiceListSchema,
    GetInsightResult: GetInsightResultSchema,
    GroupARN: GroupARNSchema,
    GroupName: GroupNameSchema,
    Insight: InsightSchema,
    InsightCategory: InsightCategorySchema,
    InsightCategoryList: InsightCategoryListSchema,
    InsightId: InsightIdSchema,
    InsightState: InsightStateSchema,
    InsightSummaryText: InsightSummaryTextSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NullableLong: NullableLongSchema,
    RequestImpactStatistics: RequestImpactStatisticsSchema,
    ServiceId: ServiceIdSchema,
    ServiceNames: ServiceNamesSchema,
    String: StringSchema,
    ThrottledException: ThrottledExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post('/Insight', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: InsightModel.GetInsightHeaders,
    body: InsightModel.GetInsightBody,
    response: {
      200: 'GetInsightResult',
      480: 'InvalidRequestException',
      481: 'ThrottledException',
    },
    detail: {
      tags: [],
      description:
        'Retrieves the summary information of an insight. This includes impact to clients and root cause services, the top anomalous services, the category, the state of the insight, and the start and end time of the insight.',
      operationId: 'GetInsight',
    },
  })
