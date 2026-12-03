import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getVisualCrossingWebServicesRestServicesTimelineLocationHandler = defineHandler({
  param: v.object({ location: v.string() }),
  query: v.object({
    contentType: v.optional(v.string()),
    unitGroup: v.optional(v.string()),
    include: v.optional(v.string()),
    lang: v.optional(v.string()),
    key: v.string(),
  }),
})

export const getVisualCrossingWebServicesRestServicesTimelineLocationStartdateHandler =
  defineHandler({
    param: v.object({ location: v.string(), startdate: v.string() }),
    query: v.object({
      contentType: v.optional(v.string()),
      unitGroup: v.optional(v.string()),
      include: v.optional(v.string()),
      lang: v.optional(v.string()),
      key: v.string(),
    }),
  })

export const getVisualCrossingWebServicesRestServicesTimelineLocationStartdateEnddateHandler =
  defineHandler({
    param: v.object({ location: v.string(), startdate: v.string(), enddate: v.string() }),
    query: v.object({
      contentType: v.optional(v.string()),
      unitGroup: v.optional(v.string()),
      include: v.optional(v.string()),
      lang: v.optional(v.string()),
      key: v.string(),
    }),
  })

export const getVisualCrossingWebServicesRestServicesWeatherdataForecastHandler = defineHandler({
  query: v.partial(
    v.object({
      sendAsDatasource: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      allowAsynch: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      shortColumnNames: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      locations: v.string(),
      aggregateHours: v.string(),
      contentType: v.string(),
      unitGroup: v.string(),
      key: v.string(),
    }),
  ),
})

export const getVisualCrossingWebServicesRestServicesWeatherdataHistoryHandler = defineHandler({
  query: v.partial(
    v.object({
      maxDistance: v.string(),
      shortColumnNames: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      endDateTime: v.string(),
      aggregateHours: v.string(),
      collectStationContributions: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      startDateTime: v.string(),
      maxStations: v.string(),
      allowAsynch: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      locations: v.string(),
      includeNormals: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      contentType: v.string(),
      unitGroup: v.string(),
      key: v.string(),
    }),
  ),
})
