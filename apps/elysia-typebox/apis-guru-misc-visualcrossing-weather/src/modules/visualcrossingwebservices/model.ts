import { t, type UnwrapSchema } from 'elysia'

export const VisualcrossingwebservicesModel = {
  getVisualCrossingWebServicesRestServicesTimelineByLocationParams: t.Object({
    location: t.String(),
  }),
  getVisualCrossingWebServicesRestServicesTimelineByLocationQuery: t.Object({
    contentType: t.Optional(t.String()),
    unitGroup: t.Optional(t.String()),
    include: t.Optional(t.String()),
    lang: t.Optional(t.String()),
    key: t.String(),
  }),
  getVisualCrossingWebServicesRestServicesTimelineByLocationByStartdateParams: t.Object({
    location: t.String(),
    startdate: t.String(),
  }),
  getVisualCrossingWebServicesRestServicesTimelineByLocationByStartdateQuery: t.Object({
    contentType: t.Optional(t.String()),
    unitGroup: t.Optional(t.String()),
    include: t.Optional(t.String()),
    lang: t.Optional(t.String()),
    key: t.String(),
  }),
  getVisualCrossingWebServicesRestServicesTimelineByLocationByStartdateByEnddateParams: t.Object({
    location: t.String(),
    startdate: t.String(),
    enddate: t.String(),
  }),
  getVisualCrossingWebServicesRestServicesTimelineByLocationByStartdateByEnddateQuery: t.Object({
    contentType: t.Optional(t.String()),
    unitGroup: t.Optional(t.String()),
    include: t.Optional(t.String()),
    lang: t.Optional(t.String()),
    key: t.String(),
  }),
  getVisualCrossingWebServicesRestServicesWeatherdataForecastQuery: t.Object({
    sendAsDatasource: t.Optional(t.Boolean()),
    allowAsynch: t.Optional(t.Boolean()),
    shortColumnNames: t.Optional(t.Boolean()),
    locations: t.Optional(t.String()),
    aggregateHours: t.Optional(t.String()),
    contentType: t.Optional(t.String()),
    unitGroup: t.Optional(t.String()),
    key: t.Optional(t.String()),
  }),
  getVisualCrossingWebServicesRestServicesWeatherdataHistoryQuery: t.Object({
    maxDistance: t.Optional(t.String()),
    shortColumnNames: t.Optional(t.Boolean()),
    endDateTime: t.Optional(t.String()),
    aggregateHours: t.Optional(t.String()),
    collectStationContributions: t.Optional(t.Boolean()),
    startDateTime: t.Optional(t.String()),
    maxStations: t.Optional(t.String()),
    allowAsynch: t.Optional(t.Boolean()),
    locations: t.Optional(t.String()),
    includeNormals: t.Optional(t.Boolean()),
    contentType: t.Optional(t.String()),
    unitGroup: t.Optional(t.String()),
    key: t.Optional(t.String()),
  }),
} as const

export type VisualcrossingwebservicesModel = {
  [k in keyof typeof VisualcrossingwebservicesModel]: UnwrapSchema<
    (typeof VisualcrossingwebservicesModel)[k]
  >
}
