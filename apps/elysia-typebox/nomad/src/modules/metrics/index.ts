import { Elysia, t } from 'elysia'
import {
  GaugeValueSchema,
  MetricsSummarySchema,
  PointValueSchema,
  SampledValueSchema,
} from '../../components/schemas'
import { MetricsModel } from './model'

export const metrics = new Elysia()
  .model({
    GaugeValue: GaugeValueSchema,
    MetricsSummary: MetricsSummarySchema,
    PointValue: PointValueSchema,
    SampledValue: SampledValueSchema,
  })
  .get('/metrics', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.GetMetricsSummaryQuery,
    response: { 200: 'MetricsSummary', 400: t.Void(), 403: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: { tags: ['Metrics'], operationId: 'GetMetricsSummary' },
  })
