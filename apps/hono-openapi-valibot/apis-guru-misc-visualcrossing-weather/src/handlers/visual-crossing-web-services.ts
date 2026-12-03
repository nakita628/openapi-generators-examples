import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const visualCrossingWebServicesHandler = new Hono()
  .get(
    '/VisualCrossingWebServices/rest/services/timeline/:location',
    describeRoute({
      description:
        'Seamless access to daily and hourly historical and forecast weather data plus weather alerts, events and current conditions.',
      responses: { '200': { description: 'Auto generated using Swagger Inspector' } },
      servers: [{ url: 'https://weather.visualcrossing.com' }],
      summary: 'Historical and Forecast Weather API',
      tags: ['Timeline Weather API (15-day forecast request)'],
    }),
    validator('param', v.object({ location: v.string() })),
    validator(
      'query',
      v.object({
        contentType: v.optional(v.string()),
        unitGroup: v.optional(v.string()),
        include: v.optional(v.string()),
        lang: v.optional(v.string()),
        key: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/VisualCrossingWebServices/rest/services/timeline/:location/:startdate',
    describeRoute({
      description:
        'Seamless access to daily and hourly historical and forecast weather data plus weather alerts, events and current conditions.',
      responses: { '200': { description: 'Auto generated using Swagger Inspector' } },
      servers: [{ url: 'https://weather.visualcrossing.com' }],
      summary: 'Historical and Forecast Weather API',
      tags: ['Timeline Weather API (single date request)'],
    }),
    validator('param', v.object({ location: v.string(), startdate: v.string() })),
    validator(
      'query',
      v.object({
        contentType: v.optional(v.string()),
        unitGroup: v.optional(v.string()),
        include: v.optional(v.string()),
        lang: v.optional(v.string()),
        key: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/VisualCrossingWebServices/rest/services/timeline/:location/:startdate/:enddate',
    describeRoute({
      description:
        'Seamless access to daily and hourly historical and forecast weather data plus weather alerts, events and current conditions.',
      responses: { '200': { description: 'Auto generated using Swagger Inspector' } },
      servers: [{ url: 'https://weather.visualcrossing.com' }],
      summary: 'Historical and Forecast Weather API',
      tags: ['Timeline Weather API (date range request)'],
    }),
    validator(
      'param',
      v.object({ location: v.string(), startdate: v.string(), enddate: v.string() }),
    ),
    validator(
      'query',
      v.object({
        contentType: v.optional(v.string()),
        unitGroup: v.optional(v.string()),
        include: v.optional(v.string()),
        lang: v.optional(v.string()),
        key: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/VisualCrossingWebServices/rest/services/weatherdata/forecast',
    describeRoute({
      description:
        'Provides access to weather forecast information. The forecast is available for up to 15 days at the hourly, 12 hour and daily summary level.',
      responses: { '200': { description: 'Auto generated using Swagger Inspector' } },
      servers: [{ url: 'https://weather.visualcrossing.com' }],
      summary: 'Weather Forecast API',
      tags: ['Weather Forecast'],
    }),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/VisualCrossingWebServices/rest/services/weatherdata/history',
    describeRoute({
      description:
        'The weather history data is suitable for retrieving hourly or daily historical weather records.',
      responses: { '200': { description: 'Auto generated using Swagger Inspector' } },
      servers: [{ url: 'https://weather.visualcrossing.com' }],
      summary: 'Retrieves hourly or daily historical weather records.',
      tags: ['Historical Weather'],
    }),
    validator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
