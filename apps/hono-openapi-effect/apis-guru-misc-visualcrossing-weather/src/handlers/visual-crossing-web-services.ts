import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ location: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentType: Schema.optionalKey(Schema.String),
          unitGroup: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
          lang: Schema.optionalKey(Schema.String),
          key: Schema.String,
        }),
      ),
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ location: Schema.String, startdate: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentType: Schema.optionalKey(Schema.String),
          unitGroup: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
          lang: Schema.optionalKey(Schema.String),
          key: Schema.String,
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location: Schema.String,
          startdate: Schema.String,
          enddate: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contentType: Schema.optionalKey(Schema.String),
          unitGroup: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
          lang: Schema.optionalKey(Schema.String),
          key: Schema.String,
        }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sendAsDatasource: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          allowAsynch: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          shortColumnNames: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          locations: Schema.optionalKey(Schema.String),
          aggregateHours: Schema.optionalKey(Schema.String),
          contentType: Schema.optionalKey(Schema.String),
          unitGroup: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxDistance: Schema.optionalKey(Schema.String),
          shortColumnNames: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          endDateTime: Schema.optionalKey(Schema.String),
          aggregateHours: Schema.optionalKey(Schema.String),
          collectStationContributions: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          startDateTime: Schema.optionalKey(Schema.String),
          maxStations: Schema.optionalKey(Schema.String),
          allowAsynch: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          locations: Schema.optionalKey(Schema.String),
          includeNormals: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          contentType: Schema.optionalKey(Schema.String),
          unitGroup: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
