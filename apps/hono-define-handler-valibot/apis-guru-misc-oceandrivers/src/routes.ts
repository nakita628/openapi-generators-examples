import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getV10CompareStationStationNameIndexHandler = defineHandler({
  param: v.object({ stationName: v.optional(v.string(), 'cnarenal') }),
})

export const getV10GetAemetStationStationNamePeriodIndexHandler = defineHandler({
  param: v.object({
    stationName: v.optional(v.string(), 'aeropuertopalma'),
    period: v.optional(v.string(), 'lastdata'),
  }),
})

export const getV10GetEasyWindEasywindIdIndexHandler = defineHandler({
  param: v.object({ easywindId: v.optional(v.string(), 'EW013') }),
  query: v.object({ period: v.optional(v.string(), 'latestdata') }),
})

export const getV10GetEventStationsEventIdIndexHandler = defineHandler({
  param: v.object({ eventId: v.optional(v.string(), 'trofeoprincesasofia') }),
})

export const getV10GetForecastPointsYatchclubidLanguageLanguageHandler = defineHandler({
  param: v.object({ yatchclubid: v.optional(v.string(), 'cnarenal'), language: v.string() }),
})

export const getV10GetForecastTimeSeriesLatitudeLongitudeIndexHandler = defineHandler({
  param: v.object({
    latitude: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        '39.49',
      ),
      v.metadata({ default: 39.49 }),
    ),
    longitude: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        '2.74',
      ),
      v.metadata({ default: 2.74 }),
    ),
  }),
  query: v.object({
    inittime: v.optional(v.string()),
    endtime: v.optional(v.string()),
    days: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    hours: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    weather: v.string(),
    wave: v.optional(v.string()),
    entryid: v.optional(v.string()),
  }),
})

export const getV10GetForecastTimeSeriesWrfLatitudeLongitudeIndexHandler = defineHandler({
  param: v.object({
    latitude: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        '39.49',
      ),
      v.metadata({ default: 39.49 }),
    ),
    longitude: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        '2.74',
      ),
      v.metadata({ default: 2.74 }),
    ),
  }),
  query: v.object({
    inittime: v.optional(v.string()),
    endtime: v.optional(v.string()),
    days: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    hours: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    ),
    weather: v.string(),
    wave: v.optional(v.string()),
    entryid: v.optional(v.string()),
  }),
})

export const getV10GetSocibWeatherStationStationNamePeriodIndexHandler = defineHandler({
  param: v.object({
    stationName: v.optional(v.string(), 'boyaenderrocat'),
    period: v.optional(v.string(), 'lastdata'),
  }),
})

export const getV10GetWeatherDisplayStationNameIndexHandler = defineHandler({
  param: v.object({ stationName: v.optional(v.string(), 'cnarenal') }),
  query: v.object({ period: v.optional(v.string(), 'latestdata') }),
})

export const getV10GetWebCamsIndexHandler = defineHandler({})
