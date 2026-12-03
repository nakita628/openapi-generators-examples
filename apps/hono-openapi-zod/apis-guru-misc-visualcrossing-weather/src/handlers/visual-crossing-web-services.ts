import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
    validator('param', z.object({ location: z.string() })),
    validator(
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
    describeRoute({
      description:
        'Seamless access to daily and hourly historical and forecast weather data plus weather alerts, events and current conditions.',
      responses: { '200': { description: 'Auto generated using Swagger Inspector' } },
      servers: [{ url: 'https://weather.visualcrossing.com' }],
      summary: 'Historical and Forecast Weather API',
      tags: ['Timeline Weather API (single date request)'],
    }),
    validator('param', z.object({ location: z.string(), startdate: z.string() })),
    validator(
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
      z.object({ location: z.string(), startdate: z.string(), enddate: z.string() }),
    ),
    validator(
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
