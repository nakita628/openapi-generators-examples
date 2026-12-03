import { Elysia } from 'elysia'
import {
  AnomalousServiceSchema,
  AnomalousServiceListSchema,
  EventSummaryTextSchema,
  GetInsightEventsResultSchema,
  InsightEventSchema,
  InsightEventListSchema,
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
import { InsighteventsModel } from './model'

export const insightevents = new Elysia()
  .model({
    AnomalousService: AnomalousServiceSchema,
    AnomalousServiceList: AnomalousServiceListSchema,
    EventSummaryText: EventSummaryTextSchema,
    GetInsightEventsResult: GetInsightEventsResultSchema,
    InsightEvent: InsightEventSchema,
    InsightEventList: InsightEventListSchema,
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
  .post('/InsightEvents', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: InsighteventsModel.GetInsightEventsQuery,
    headers: InsighteventsModel.GetInsightEventsHeaders,
    body: InsighteventsModel.GetInsightEventsBody,
    response: {
      200: 'GetInsightEventsResult',
      480: 'InvalidRequestException',
      481: 'ThrottledException',
    },
    detail: {
      tags: [],
      description:
        "X-Ray reevaluates insights periodically until they're resolved, and records each intermediate state as an event. You can review an insight's events in the Impact Timeline on the Inspect page in the X-Ray console.",
      operationId: 'GetInsightEvents',
    },
  })
