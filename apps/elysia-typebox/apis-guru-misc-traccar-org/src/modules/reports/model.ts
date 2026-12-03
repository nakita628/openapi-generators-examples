import { t, type UnwrapSchema } from 'elysia'
import {
  EventSchema,
  PositionSchema,
  ReportStopsSchema,
  ReportSummarySchema,
  ReportTripsSchema,
} from '../../components/schemas'

export const ReportsModel = {
  getReportsEventsQuery: t.Object({
    deviceId: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    groupId: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    type: t.Optional(t.Array(t.String())),
    from: t.Date(),
    to: t.Date(),
  }),
  getReportsEventsResponse200: t.Array(EventSchema),
  getReportsRouteQuery: t.Object({
    deviceId: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    groupId: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    from: t.Date(),
    to: t.Date(),
  }),
  getReportsRouteResponse200: t.Array(PositionSchema),
  getReportsStopsQuery: t.Object({
    deviceId: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    groupId: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    from: t.Date(),
    to: t.Date(),
  }),
  getReportsStopsResponse200: t.Array(ReportStopsSchema),
  getReportsSummaryQuery: t.Object({
    deviceId: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    groupId: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    from: t.Date(),
    to: t.Date(),
  }),
  getReportsSummaryResponse200: t.Array(ReportSummarySchema),
  getReportsTripsQuery: t.Object({
    deviceId: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    groupId: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
    from: t.Date(),
    to: t.Date(),
  }),
  getReportsTripsResponse200: t.Array(ReportTripsSchema),
} as const

export type ReportsModel = {
  [k in keyof typeof ReportsModel]: UnwrapSchema<(typeof ReportsModel)[k]>
}
