import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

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
    validator('param', type({ location: 'string' })),
    validator(
      'query',
      type({
        'contentType?': 'string',
        'unitGroup?': 'string',
        'include?': 'string',
        'lang?': 'string',
        key: 'string',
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
    validator('param', type({ location: 'string', startdate: 'string' })),
    validator(
      'query',
      type({
        'contentType?': 'string',
        'unitGroup?': 'string',
        'include?': 'string',
        'lang?': 'string',
        key: 'string',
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
    validator('param', type({ location: 'string', startdate: 'string', enddate: 'string' })),
    validator(
      'query',
      type({
        'contentType?': 'string',
        'unitGroup?': 'string',
        'include?': 'string',
        'lang?': 'string',
        key: 'string',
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
      type({
        'sendAsDatasource?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'allowAsynch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'shortColumnNames?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'locations?': 'string',
        'aggregateHours?': 'string',
        'contentType?': 'string',
        'unitGroup?': 'string',
        'key?': 'string',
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
      type({
        'maxDistance?': 'string',
        'shortColumnNames?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'endDateTime?': 'string',
        'aggregateHours?': 'string',
        'collectStationContributions?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'startDateTime?': 'string',
        'maxStations?': 'string',
        'allowAsynch?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'locations?': 'string',
        'includeNormals?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'contentType?': 'string',
        'unitGroup?': 'string',
        'key?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
