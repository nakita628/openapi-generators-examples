import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const visualCrossingWebServicesHandler = new Hono()
  .get(
    '/VisualCrossingWebServices/rest/services/timeline/:location',
    sValidator('param', z.object({ location: z.string() })),
    sValidator(
      'query',
      z.object({
        contentType: z.string().exactOptional(),
        unitGroup: z.string().exactOptional(),
        include: z.string().exactOptional(),
        lang: z.string().exactOptional(),
        key: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/VisualCrossingWebServices/rest/services/timeline/:location/:startdate',
    sValidator('param', z.object({ location: z.string(), startdate: z.string() })),
    sValidator(
      'query',
      z.object({
        contentType: z.string().exactOptional(),
        unitGroup: z.string().exactOptional(),
        include: z.string().exactOptional(),
        lang: z.string().exactOptional(),
        key: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/VisualCrossingWebServices/rest/services/timeline/:location/:startdate/:enddate',
    sValidator(
      'param',
      z.object({ location: z.string(), startdate: z.string(), enddate: z.string() }),
    ),
    sValidator(
      'query',
      z.object({
        contentType: z.string().exactOptional(),
        unitGroup: z.string().exactOptional(),
        include: z.string().exactOptional(),
        lang: z.string().exactOptional(),
        key: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/VisualCrossingWebServices/rest/services/weatherdata/forecast',
    sValidator(
      'query',
      z.object({
        sendAsDatasource: z.stringbool().exactOptional(),
        allowAsynch: z.stringbool().exactOptional(),
        shortColumnNames: z.stringbool().exactOptional(),
        locations: z.string().exactOptional(),
        aggregateHours: z.string().exactOptional(),
        contentType: z.string().exactOptional(),
        unitGroup: z.string().exactOptional(),
        key: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/VisualCrossingWebServices/rest/services/weatherdata/history',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
