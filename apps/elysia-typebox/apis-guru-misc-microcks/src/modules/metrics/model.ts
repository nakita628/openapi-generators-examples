import { t, type UnwrapSchema } from 'elysia'
import {
  DailyInvocationStatisticSchema,
  TestResultSummarySchema,
  WeightedMetricValueSchema,
} from '../../components/schemas'

export const MetricsModel = {
  GetConformanceMetricsAggregationResponse200: t.Array(WeightedMetricValueSchema),
  GetServiceTestConformanceMetricParams: t.Object({ serviceId: t.String() }),
  GetAggregatedInvocationsStatsQuery: t.Object({ day: t.Optional(t.String()) }),
  GetLatestAggregatedInvocationsStatsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GetTopIvnocationsStatsByDayQuery: t.Object({
    day: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GetTopIvnocationsStatsByDayResponse200: t.Array(DailyInvocationStatisticSchema),
  GetInvocationStatsByServiceParams: t.Object({
    serviceName: t.String(),
    serviceVersion: t.String(),
  }),
  GetInvocationStatsByServiceQuery: t.Object({ day: t.Optional(t.String()) }),
  GetLatestTestResultsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  GetLatestTestResultsResponse200: t.Array(TestResultSummarySchema),
} as const

export type MetricsModel = {
  [k in keyof typeof MetricsModel]: UnwrapSchema<(typeof MetricsModel)[k]>
}
