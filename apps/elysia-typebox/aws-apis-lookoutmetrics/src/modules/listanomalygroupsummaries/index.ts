import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AnomalyGroupStatisticsSchema,
  AnomalyGroupSummarySchema,
  AnomalyGroupSummaryListSchema,
  ColumnNameSchema,
  IntegerSchema,
  InternalServerExceptionSchema,
  ItemizedMetricStatsSchema,
  ItemizedMetricStatsListSchema,
  ListAnomalyGroupSummariesResponseSchema,
  MetricNameSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  ScoreSchema,
  TimestampStringSchema,
  TooManyRequestsExceptionSchema,
  UUIDSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ListanomalygroupsummariesModel } from './model'

export const listanomalygroupsummaries = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AnomalyGroupStatistics: AnomalyGroupStatisticsSchema,
    AnomalyGroupSummary: AnomalyGroupSummarySchema,
    AnomalyGroupSummaryList: AnomalyGroupSummaryListSchema,
    ColumnName: ColumnNameSchema,
    Integer: IntegerSchema,
    InternalServerException: InternalServerExceptionSchema,
    ItemizedMetricStats: ItemizedMetricStatsSchema,
    ItemizedMetricStatsList: ItemizedMetricStatsListSchema,
    ListAnomalyGroupSummariesResponse: ListAnomalyGroupSummariesResponseSchema,
    MetricName: MetricNameSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Score: ScoreSchema,
    TimestampString: TimestampStringSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UUID: UUIDSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/ListAnomalyGroupSummaries', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListanomalygroupsummariesModel.ListAnomalyGroupSummariesQuery,
    headers: ListanomalygroupsummariesModel.ListAnomalyGroupSummariesHeaders,
    body: ListanomalygroupsummariesModel.ListAnomalyGroupSummariesBody,
    response: {
      200: 'ListAnomalyGroupSummariesResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'InternalServerException',
      483: 'AccessDeniedException',
      484: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Returns a list of anomaly groups.',
      operationId: 'ListAnomalyGroupSummaries',
    },
  })
