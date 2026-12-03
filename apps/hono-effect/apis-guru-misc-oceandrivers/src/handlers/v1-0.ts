import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const v10Handler = new Hono()
  .get(
    '/v1.0/compareStation/:stationName/',
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          easywindId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('EW013'))),
        }),
      ),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stationName: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('cnarenal')),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          period: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latestdata'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1.0/getWebCams/', (c) => { throw new Error('Not implemented') })
