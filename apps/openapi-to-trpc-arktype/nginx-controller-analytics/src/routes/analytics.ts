import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AlertRuleSchema,
  AlertRuleStatusSchema,
  AlertSchema,
  CurrentStatusSchema,
  DesiredStateSchema,
  DimensionDescriptionRecordSchema,
  EventQueryResultSchema,
  EventSchema,
  ForwarderListResponseSchema,
  ForwarderSchema,
  ListDimensionsDescriptionsResponseSchema,
  ListMetricsDescriptionsResponseSchema,
  MetricDescriptionRecordSchema,
  MetricQueryResultSchema,
  ResourceMetaSchema,
  TimeSchema,
} from '../components'

const t = initTRPC.create()

export const analyticsRouter = t.router({
  getAnalyticsAlertsRules: t.procedure.output(type(AlertRuleSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAnalyticsAlertsRules: t.procedure
    .input(AlertRuleSchema)
    .output(AlertRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsAlertsRulesAlertRuleName: t.procedure
    .input(type({ alertRuleName: 'string' }))
    .output(AlertRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAnalyticsAlertsRulesAlertRuleName: t.procedure
    .input(
      type({
        alertRuleName: 'string',
        metadata: ResourceMetaSchema,
        'userEmail?': type('string.email').describe(
          'Email of the user who created the Alert Rule.',
        ),
        metric: type('string').describe('A valid metric from the catalog.'),
        'aggregation?': type('string').describe(
          'Aggregation of the metric over the configured period of time.',
        ),
        'filter?': type('string').describe(
          "The use of filter parameter limits the metrics data samples being taken into account for Alert Rule calculation\nto those matching the filter expression.\nFilter parameter syntax works the same as for `/analytics/metrics` API.\n\n- An empty filter parameter indicates that all collected data is going to be taken into account for Alert Rule calculation\n- `filter=app='myapp' AND (env='prod' or env='dev')` indicates that only samples related to desired app/env will be taken into account\n",
        ),
        'groupBy?': type('string').describe(
          'When `groupBy` is provided, alerts will be triggered for each distinct group of provided dimension(s).\nGroupBy parameter syntax works the same as for `/analytics/metrics` API.\n',
        ),
        threshold: type('number').describe(
          'Threshold to which the metric value will be compared to.',
        ),
        operator: type("'ge' | 'le'").describe(
          'Operator that defines which metric values will trigger an alert:\n\n- `ge`: metric value must be greater than or equal to the threshold in order to trigger an alert\n- `le`: metric value must be less than or equal to the threshold in order to trigger an alert\n',
        ),
        period: type('string').describe(
          'Period from which the metric aggregated value is calculated.\n\nMust be a valid duration - a string starting with a number followed by a unit of time (`h`, `m` or `s`).\n\n24h is the maximum allowed period.\n',
        ),
        'notificationType?': type("'email'").describe(
          'Defines how notifications about triggered Alerts will be delivered to the user.',
        ),
        'emailAddresses?': type('string.email[]')
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'mute?': type('boolean').describe(
          'Indicates if the Alert Rule is muted. (Muted Alert Rules will not trigger notifications).',
        ),
        'status?': AlertRuleStatusSchema,
      }),
    )
    .output(AlertRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAnalyticsAlertsRulesAlertRuleName: t.procedure
    .input(type({ alertRuleName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsAlertsRulesAlertRuleNameAlerts: t.procedure
    .input(type({ alertRuleName: 'string' }))
    .output(type(AlertSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsAlertsRulesAlertRuleNameAlertsAlertId: t.procedure
    .input(type({ alertRuleName: 'string', alertId: 'string.uuid' }))
    .output(AlertSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsCatalogsMetrics: t.procedure
    .output(ListMetricsDescriptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsCatalogsMetricsMetricName: t.procedure
    .input(type({ metricName: 'string' }))
    .output(MetricDescriptionRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsCatalogsDimensions: t.procedure
    .output(ListDimensionsDescriptionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsCatalogsDimensionsDimensionName: t.procedure
    .input(type({ dimensionName: 'string' }))
    .output(DimensionDescriptionRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsEvents: t.procedure
    .input(
      type({
        'startTime?': TimeSchema,
        'endTime?': TimeSchema,
        'filter?': 'string',
        'orderBy?': 'string',
        'page?': 'number.integer',
        'pageToken?': 'string',
        'pageSize?': 'number.integer',
        'includeTotal?': 'boolean',
      }),
    )
    .output(EventQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsEventsId: t.procedure
    .input(type({ id: 'string' }))
    .output(EventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsForwarders: t.procedure.output(ForwarderListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAnalyticsForwarders: t.procedure
    .input(ForwarderSchema)
    .output(ForwarderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsForwardersForwarderName: t.procedure
    .input(type({ forwarderName: 'string' }))
    .output(ForwarderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAnalyticsForwardersForwarderName: t.procedure
    .input(
      type({
        forwarderName: 'string',
        metadata: ResourceMetaSchema,
        desiredState: DesiredStateSchema,
        'currentStatus?': CurrentStatusSchema,
      }),
    )
    .output(ForwarderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAnalyticsForwardersForwarderName: t.procedure
    .input(type({ forwarderName: 'string' }))
    .output(ForwarderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsMetrics: t.procedure
    .input(
      type({
        names: 'string',
        'startTime?': TimeSchema,
        'endTime?': TimeSchema,
        'resolution?': 'string',
        'filter?': 'string',
        'groupBy?': 'string',
        'seriesLimit?': 'number.integer',
        'orderSeriesBy?': 'string',
        'dimensions?': 'string',
      }),
    )
    .output(MetricQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
