import { t, type UnwrapSchema } from 'elysia'
import {
  GlobalHealthReportIndicatorHealthStatusSchema,
  GlobalHealthReportIndicatorsSchema,
} from '../../components/schemas'

export const HealthReportModel = {
  healthReportQuery: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    verbose: t.Optional(t.Boolean({ default: true })),
    size: t.Optional(t.Number({ default: 1000 })),
  }),
  healthReportResponse200: t.Object({
    cluster_name: t.String(),
    indicators: GlobalHealthReportIndicatorsSchema,
    status: t.Optional(GlobalHealthReportIndicatorHealthStatusSchema),
  }),
  healthReport1Params: t.Object({ feature: t.Union([t.String(), t.Array(t.String())]) }),
  healthReport1Query: t.Object({
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    verbose: t.Optional(t.Boolean({ default: true })),
    size: t.Optional(t.Number({ default: 1000 })),
  }),
  healthReport1Response200: t.Object({
    cluster_name: t.String(),
    indicators: GlobalHealthReportIndicatorsSchema,
    status: t.Optional(GlobalHealthReportIndicatorHealthStatusSchema),
  }),
} as const

export type HealthReportModel = {
  [k in keyof typeof HealthReportModel]: UnwrapSchema<(typeof HealthReportModel)[k]>
}
