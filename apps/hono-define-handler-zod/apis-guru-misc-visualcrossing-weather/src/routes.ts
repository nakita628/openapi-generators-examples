import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getVisualCrossingWebServicesRestServicesTimelineLocationHandler = defineHandler({
  param: z.object({ location: z.string() }),
  query: z.object({
    contentType: z.string().exactOptional(),
    unitGroup: z.string().exactOptional(),
    include: z.string().exactOptional(),
    lang: z.string().exactOptional(),
    key: z.string(),
  }),
})

export const getVisualCrossingWebServicesRestServicesTimelineLocationStartdateHandler =
  defineHandler({
    param: z.object({ location: z.string(), startdate: z.string() }),
    query: z.object({
      contentType: z.string().exactOptional(),
      unitGroup: z.string().exactOptional(),
      include: z.string().exactOptional(),
      lang: z.string().exactOptional(),
      key: z.string(),
    }),
  })

export const getVisualCrossingWebServicesRestServicesTimelineLocationStartdateEnddateHandler =
  defineHandler({
    param: z.object({ location: z.string(), startdate: z.string(), enddate: z.string() }),
    query: z.object({
      contentType: z.string().exactOptional(),
      unitGroup: z.string().exactOptional(),
      include: z.string().exactOptional(),
      lang: z.string().exactOptional(),
      key: z.string(),
    }),
  })

export const getVisualCrossingWebServicesRestServicesWeatherdataForecastHandler = defineHandler({
  query: z.object({
    sendAsDatasource: z.stringbool().exactOptional(),
    allowAsynch: z.stringbool().exactOptional(),
    shortColumnNames: z.stringbool().exactOptional(),
    locations: z.string().exactOptional(),
    aggregateHours: z.string().exactOptional(),
    contentType: z.string().exactOptional(),
    unitGroup: z.string().exactOptional(),
    key: z.string().exactOptional(),
  }),
})

export const getVisualCrossingWebServicesRestServicesWeatherdataHistoryHandler = defineHandler({
  query: z.object({
    maxDistance: z.string().exactOptional(),
    shortColumnNames: z.stringbool().exactOptional(),
    endDateTime: z.string().exactOptional(),
    aggregateHours: z.string().exactOptional(),
    collectStationContributions: z.stringbool().exactOptional(),
    startDateTime: z.string().exactOptional(),
    maxStations: z.string().exactOptional(),
    allowAsynch: z.stringbool().exactOptional(),
    locations: z.string().exactOptional(),
    includeNormals: z.stringbool().exactOptional(),
    contentType: z.string().exactOptional(),
    unitGroup: z.string().exactOptional(),
    key: z.string().exactOptional(),
  }),
})
