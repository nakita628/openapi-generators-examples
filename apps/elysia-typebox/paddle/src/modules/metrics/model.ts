import { t, type UnwrapSchema } from 'elysia'
import {
  MetaSchema,
  MetricEntityDefinitionSchema,
  MetricsTimeseriesActiveSubscribersSchema,
  MetricsTimeseriesChargebacksSchema,
  MetricsTimeseriesCheckoutConversionSchema,
  MetricsTimeseriesMonthlyRecurringRevenueSchema,
  MetricsTimeseriesMonthlyRecurringRevenueChangeSchema,
  MetricsTimeseriesRefundsSchema,
  MetricsTimeseriesRevenueSchema,
} from '../../components/schemas'

export const MetricsModel = {
  listExploreMetricEntitiesQuery: t.Object({
    entity: t.Optional(
      t.UnionEnum(
        [
          'transactions.completed',
          'adjustments.refunds',
          'adjustments.chargebacks',
          'checkouts',
          'subscriptions',
        ],
        {
          title: 'Metric entity',
          description:
            "Entity name for a queryable Explore metric. Pass it as the `entity` when you query.\n\n`subscriptions` isn't available in sandbox, where it's treated as `unknown_entity`.",
          default: undefined,
        },
      ),
    ),
  }),
  listExploreMetricEntitiesResponse200: t.Object({
    data: t.Array(MetricEntityDefinitionSchema),
    meta: MetaSchema,
  }),
  runExploreMetricsQueryQuery: t.Object({
    after: t.Optional(
      t.String({
        description:
          'Base64-encoded pagination cursor returned in `meta.pagination.next`. Send it back unchanged as the `after` query parameter, along with the same request body, to get the next page. A cursor is only valid for the query that produced it. It expires after an hour, extended each time you use it, up to a maximum of 24 hours.',
      }),
    ),
  }),
  getMetricsMonthlyRecurringRevenueQuery: t.Object({ from: t.Date(), to: t.Date() }),
  getMetricsMonthlyRecurringRevenueResponse200: t.Object({
    data: MetricsTimeseriesMonthlyRecurringRevenueSchema,
    meta: MetaSchema,
  }),
  getMetricsActiveSubscribersQuery: t.Object({ from: t.Date(), to: t.Date() }),
  getMetricsActiveSubscribersResponse200: t.Object({
    data: MetricsTimeseriesActiveSubscribersSchema,
    meta: MetaSchema,
  }),
  getMetricsMonthlyRecurringRevenueChangeQuery: t.Object({ from: t.Date(), to: t.Date() }),
  getMetricsMonthlyRecurringRevenueChangeResponse200: t.Object({
    data: MetricsTimeseriesMonthlyRecurringRevenueChangeSchema,
    meta: MetaSchema,
  }),
  getMetricsRevenueQuery: t.Object({ from: t.Date(), to: t.Date() }),
  getMetricsRevenueResponse200: t.Object({
    data: MetricsTimeseriesRevenueSchema,
    meta: MetaSchema,
  }),
  getMetricsRefundsQuery: t.Object({ from: t.Date(), to: t.Date() }),
  getMetricsRefundsResponse200: t.Object({
    data: MetricsTimeseriesRefundsSchema,
    meta: MetaSchema,
  }),
  getMetricsChargebacksQuery: t.Object({ from: t.Date(), to: t.Date() }),
  getMetricsChargebacksResponse200: t.Object({
    data: MetricsTimeseriesChargebacksSchema,
    meta: MetaSchema,
  }),
  getMetricsCheckoutConversionQuery: t.Object({ from: t.Date(), to: t.Date() }),
  getMetricsCheckoutConversionResponse200: t.Object({
    data: MetricsTimeseriesCheckoutConversionSchema,
    meta: MetaSchema,
  }),
} as const

export type MetricsModel = {
  [k in keyof typeof MetricsModel]: UnwrapSchema<(typeof MetricsModel)[k]>
}
