import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const getV10CompareStationStationNameIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      stationName: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('cnarenal'))),
    }),
  ),
})

export const getV10GetAemetStationStationNamePeriodIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      stationName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('aeropuertopalma')),
      ),
      period: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('lastdata'))),
    }),
  ),
})

export const getV10GetEasyWindEasywindIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      easywindId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('EW013'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      period: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latestdata'))),
    }),
  ),
})

export const getV10GetEventStationsEventIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      eventId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('trofeoprincesasofia')),
      ),
    }),
  ),
})

export const getV10GetForecastPointsYatchclubidLanguageLanguageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      yatchclubid: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('cnarenal'))),
      language: Schema.String,
    }),
  ),
})

export const getV10GetForecastTimeSeriesLatitudeLongitudeIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  query: Schema.toStandardSchemaV1(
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
})

export const getV10GetForecastTimeSeriesWrfLatitudeLongitudeIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  query: Schema.toStandardSchemaV1(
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
})

export const getV10GetSocibWeatherStationStationNamePeriodIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      stationName: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('boyaenderrocat')),
      ),
      period: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('lastdata'))),
    }),
  ),
})

export const getV10GetWeatherDisplayStationNameIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      stationName: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('cnarenal'))),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      period: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('latestdata'))),
    }),
  ),
})

export const getV10GetWebCamsIndexHandler = defineHandler({})
