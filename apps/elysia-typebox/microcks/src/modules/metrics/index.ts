import { Elysia } from 'elysia'
import {
  CounterMapSchema,
  DailyInvocationStatisticSchema,
  TestConformanceMetricSchema,
  TestResultSummarySchema,
  TrendSchema,
  WeightedMetricValueSchema,
} from '../../components/schemas'
import { MetricsModel } from './model'

export const metrics = new Elysia()
  .model({
    CounterMap: CounterMapSchema,
    DailyInvocationStatistic: DailyInvocationStatisticSchema,
    TestConformanceMetric: TestConformanceMetricSchema,
    TestResultSummary: TestResultSummarySchema,
    Trend: TrendSchema,
    WeightedMetricValue: WeightedMetricValueSchema,
  })
  .get('/metrics/invocations/global', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.GetAggregatedInvocationsStatsQuery,
    response: { 200: 'DailyInvocationStatistic' },
    detail: {
      tags: ['metrics'],
      summary: 'Get aggregated invocation statistics for a day',
      operationId: 'GetAggregatedInvocationsStats',
    },
  })
  .get('/metrics/conformance/aggregate', () => { throw new Error('Not implemented') }, {
    response: { 200: MetricsModel.GetConformanceMetricsAggregationResponse200 },
    detail: {
      tags: ['metrics'],
      summary: 'Get aggregation of conformance metrics',
      operationId: 'GetConformanceMetricsAggregation',
    },
  })
  .get('/metrics/conformance/service/:serviceId', ({ params }) => { throw new Error('Not implemented') }, {
    params: MetricsModel.GetServiceTestConformanceMetricParams,
    response: { 200: 'TestConformanceMetric' },
    detail: {
      tags: ['metrics'],
      summary: 'Get conformance metrics for a Service',
      operationId: 'GetServiceTestConformanceMetric',
    },
  })
  .get('/metrics/invocations/top', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.GetTopIvnocationsStatsByDayQuery,
    response: { 200: MetricsModel.GetTopIvnocationsStatsByDayResponse200 },
    detail: {
      tags: ['metrics'],
      summary: 'Get top invocation statistics for a day',
      operationId: 'GetTopIvnocationsStatsByDay',
    },
  })
  .get('/metrics/invocations/:serviceName/:serviceVersion', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MetricsModel.GetInvocationStatsByServiceParams,
    query: MetricsModel.GetInvocationStatsByServiceQuery,
    response: { 200: 'DailyInvocationStatistic' },
    detail: {
      tags: ['metrics'],
      summary: 'Get invocation statistics for Service',
      operationId: 'GetInvocationStatsByService',
    },
  })
  .get('/metrics/invocations/global/latest', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.GetLatestAggregatedInvocationsStatsQuery,
    response: { 200: 'CounterMap' },
    detail: {
      tags: ['metrics'],
      summary: 'Get aggregated invocations statistics for latest days',
      operationId: 'GetLatestAggregatedInvocationsStats',
    },
  })
  .get('/metrics/tests/latest', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.GetLatestTestResultsQuery,
    response: { 200: MetricsModel.GetLatestTestResultsResponse200 },
    detail: {
      tags: ['metrics'],
      summary: 'Get latest tests results',
      operationId: 'GetLatestTestResults',
    },
  })
