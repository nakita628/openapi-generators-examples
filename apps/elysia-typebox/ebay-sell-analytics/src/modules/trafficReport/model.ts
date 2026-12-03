import { t, type UnwrapSchema } from 'elysia'

export const TrafficReportModel = {
  getTrafficReportQuery: t.Object({
    dimension: t.Optional(t.String()),
    filter: t.Optional(t.String()),
    metric: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
} as const

export type TrafficReportModel = {
  [k in keyof typeof TrafficReportModel]: UnwrapSchema<(typeof TrafficReportModel)[k]>
}
