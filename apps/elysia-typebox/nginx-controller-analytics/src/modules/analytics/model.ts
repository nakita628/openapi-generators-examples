import { t, type UnwrapSchema } from 'elysia'
import { AlertSchema, AlertRuleSchema } from '../../components/schemas'

export const AnalyticsModel = {
  listAlertRulesResponse200: t.Array(AlertRuleSchema),
  getAlertRuleParams: t.Object({ alertRuleName: t.String() }),
  updateAlertRuleParams: t.Object({ alertRuleName: t.String() }),
  deleteAlertRuleParams: t.Object({ alertRuleName: t.String() }),
  getAlertsParams: t.Object({ alertRuleName: t.String() }),
  getAlertsResponse200: t.Array(AlertSchema),
  getAlertParams: t.Object({ alertRuleName: t.String(), alertId: t.String({ format: 'uuid' }) }),
  getMetricDescriptionParams: t.Object({ metricName: t.String() }),
  getDimensionDescriptionParams: t.Object({ dimensionName: t.String() }),
  queryEventsQuery: t.Object({
    startTime: t.Optional(
      t.String({
        example: '2019-08-07T09:57:36.088757764Z',
        description:
          'Indicates a point in time.\n\nYou can provide time using ISO 8601 format or as an offset. An offset is a string that starts with `+` or `-`, followed by a number and a unit of time (`y`, `M`, `w`, `d`, `h`, `m` or `s`).\nExamples: "2019-08-07T09:57:36.088757764Z", "now-3h"\n',
      }),
    ),
    endTime: t.Optional(
      t.String({
        example: '2019-08-07T09:57:36.088757764Z',
        description:
          'Indicates a point in time.\n\nYou can provide time using ISO 8601 format or as an offset. An offset is a string that starts with `+` or `-`, followed by a number and a unit of time (`y`, `M`, `w`, `d`, `h`, `m` or `s`).\nExamples: "2019-08-07T09:57:36.088757764Z", "now-3h"\n',
      }),
    ),
    filter: t.Optional(
      t.String({ example: "category IN ('agent','controller') AND level='debug' AND count > 100" }),
    ),
    orderBy: t.Optional(t.String({ example: 'name ASC,timestamp DESC' })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 1 })),
    pageToken: t.Optional(t.String({ example: '1573653786' })),
    pageSize: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10, default: 100 })),
    includeTotal: t.Optional(t.Boolean({ example: true, default: false })),
  }),
  queryEventsByIdParams: t.Object({
    id: t.String({ example: '00112233-4455-6677-8899-aabbccddeeff' }),
  }),
  getForwarderParams: t.Object({ forwarderName: t.String() }),
  updateForwarderParams: t.Object({ forwarderName: t.String() }),
  deleteForwarderParams: t.Object({ forwarderName: t.String() }),
  queryMetricsQuery: t.Object({
    names: t.String({ example: 'AVG(controller.agent.cpu.system),SUM(plus.upstream.bytes_rcvd)' }),
    startTime: t.Optional(
      t.String({
        example: '2019-08-07T09:57:36.088757764Z',
        description:
          'Indicates a point in time.\n\nYou can provide time using ISO 8601 format or as an offset. An offset is a string that starts with `+` or `-`, followed by a number and a unit of time (`y`, `M`, `w`, `d`, `h`, `m` or `s`).\nExamples: "2019-08-07T09:57:36.088757764Z", "now-3h"\n',
      }),
    ),
    endTime: t.Optional(
      t.String({
        example: '2019-08-07T09:57:36.088757764Z',
        description:
          'Indicates a point in time.\n\nYou can provide time using ISO 8601 format or as an offset. An offset is a string that starts with `+` or `-`, followed by a number and a unit of time (`y`, `M`, `w`, `d`, `h`, `m` or `s`).\nExamples: "2019-08-07T09:57:36.088757764Z", "now-3h"\n',
      }),
    ),
    resolution: t.Optional(t.String({ example: '30s' })),
    filter: t.Optional(
      t.String({
        example:
          "((app!='app1' OR app='app2') AND environment in ('aa', 'bb')) AND (tags!='*tag1*' AND interface='ens*')",
      }),
    ),
    groupBy: t.Optional(t.String({ example: 'app,environment' })),
    seriesLimit: t.Optional(t.Integer({ maximum: 9007199254740991, example: 25 })),
    orderSeriesBy: t.Optional(t.String({ example: 'MAX DESC', default: 'SUM DESC' })),
    dimensions: t.Optional(t.String({ example: 'app,environment' })),
  }),
} as const

export type AnalyticsModel = {
  [k in keyof typeof AnalyticsModel]: UnwrapSchema<(typeof AnalyticsModel)[k]>
}
