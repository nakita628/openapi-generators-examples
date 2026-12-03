import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const v10Handler = new Hono()
  .get(
    '/v1.0/compareStation/:stationName/',
    describeRoute({
      description: 'Get forecast and realtime information for known points<br/>None',
      operationId: 'compareStation',
      responses: { '200': { description: 'No response was specified' } },
      tags: ['ODWeather'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stationName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('cnarenal')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getAemetStation/:stationName/:period/',
    describeRoute({
      description: 'Get data from the aemet stations<br/>None',
      operationId: 'getAemetStation',
      responses: { '200': { description: 'No response was specified' } },
      tags: ['ODWeather'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stationName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('aeropuertopalma')),
          ),
          period: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('lastdata'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getEasyWind/:easywindId/',
    describeRoute({
      description: 'Get data from the easywind weather stations<br/>None',
      operationId: 'getEasywind',
      responses: { '200': { description: 'No response was specified' } },
      tags: ['ODWeather'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          easywindId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('EW013'))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          period: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latestdata'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getEventStations/:eventId/',
    describeRoute({
      description: 'Get stations in an event<br/>None',
      operationId: 'getEventStations',
      responses: { '200': { description: 'No response was specified' } },
      tags: ['ODWeather'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('trofeoprincesasofia')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getForecastPoints/:yatchclubid/language/:language',
    describeRoute({
      description: 'Get forecast points of a yatchclub<br/>None',
      operationId: 'getForecastPoints',
      responses: { '200': { description: 'No response was specified' } },
      tags: ['ODWeather'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          yatchclubid: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('cnarenal')),
          ),
          language: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getForecastTimeSeries/:latitude/:longitude/',
    describeRoute({
      description: 'Get timeseries forecast information<br/>None',
      operationId: 'getForecastTimeSeries',
      responses: { '200': { description: 'No response was specified' } },
      tags: ['ODWeather'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          latitude: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(39.49))),
          longitude: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(2.74))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inittime: Schema.optionalKey(Schema.String),
          endtime: Schema.optionalKey(Schema.String),
          days: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          hours: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          weather: Schema.String,
          wave: Schema.optionalKey(Schema.String),
          entryid: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getForecastTimeSeriesWrf/:latitude/:longitude/',
    describeRoute({
      description: 'Get timeseries forecast information<br/>None',
      operationId: 'getForecastTimeSeriesWrf',
      responses: { '200': { description: 'No response was specified' } },
      tags: ['ODWeather'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          latitude: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(39.49))),
          longitude: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(2.74))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inittime: Schema.optionalKey(Schema.String),
          endtime: Schema.optionalKey(Schema.String),
          days: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          hours: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          weather: Schema.String,
          wave: Schema.optionalKey(Schema.String),
          entryid: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getSocibWeatherStation/:stationName/:period/',
    describeRoute({
      description: 'Get data from the socib bahia de palma buoy<br/>None',
      operationId: 'getSocibWeatherStation',
      responses: { '200': { description: 'No response was specified' } },
      tags: ['ODWeather'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stationName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('boyaenderrocat')),
          ),
          period: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('lastdata'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getWeatherDisplay/:stationName/',
    describeRoute({
      description: 'Get data from the weather display software<br/>None',
      operationId: 'getWeatherDisplay',
      responses: { '200': { description: 'No response was specified' } },
      tags: ['ODWeather'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stationName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('cnarenal')),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          period: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latestdata'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1.0/getWebCams/',
    describeRoute({
      description: 'Get forecast and realtime information for known points<br/>None',
      operationId: 'getWebCams',
      responses: { '200': { description: 'No response was specified' } },
      tags: ['ODWeather'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
