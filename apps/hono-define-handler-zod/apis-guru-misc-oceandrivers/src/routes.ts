import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const getV10CompareStationStationNameIndexHandler = defineHandler({
  param: z.object({ stationName: z.string().default('cnarenal') }),
})

export const getV10GetAemetStationStationNamePeriodIndexHandler = defineHandler({
  param: z.object({
    stationName: z.string().default('aeropuertopalma'),
    period: z.string().default('lastdata'),
  }),
})

export const getV10GetEasyWindEasywindIdIndexHandler = defineHandler({
  param: z.object({ easywindId: z.string().default('EW013') }),
  query: z.object({ period: z.string().default('latestdata') }),
})

export const getV10GetEventStationsEventIdIndexHandler = defineHandler({
  param: z.object({ eventId: z.string().default('trofeoprincesasofia') }),
})

export const getV10GetForecastPointsYatchclubidLanguageLanguageHandler = defineHandler({
  param: z.object({ yatchclubid: z.string().default('cnarenal'), language: z.string() }),
})

export const getV10GetForecastTimeSeriesLatitudeLongitudeIndexHandler = defineHandler({
  param: z.object({
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .default(39.49),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .default(2.74),
  }),
  query: z.object({
    inittime: z.string().exactOptional(),
    endtime: z.string().exactOptional(),
    days: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    hours: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    weather: z.string(),
    wave: z.string().exactOptional(),
    entryid: z.string().exactOptional(),
  }),
})

export const getV10GetForecastTimeSeriesWrfLatitudeLongitudeIndexHandler = defineHandler({
  param: z.object({
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .default(39.49),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .default(2.74),
  }),
  query: z.object({
    inittime: z.string().exactOptional(),
    endtime: z.string().exactOptional(),
    days: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    hours: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    weather: z.string(),
    wave: z.string().exactOptional(),
    entryid: z.string().exactOptional(),
  }),
})

export const getV10GetSocibWeatherStationStationNamePeriodIndexHandler = defineHandler({
  param: z.object({
    stationName: z.string().default('boyaenderrocat'),
    period: z.string().default('lastdata'),
  }),
})

export const getV10GetWeatherDisplayStationNameIndexHandler = defineHandler({
  param: z.object({ stationName: z.string().default('cnarenal') }),
  query: z.object({ period: z.string().default('latestdata') }),
})

export const getV10GetWebCamsIndexHandler = defineHandler({})
