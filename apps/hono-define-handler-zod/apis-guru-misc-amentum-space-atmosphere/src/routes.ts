import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const APParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  )
  .meta({ examples: [30] })
export const AltitudeParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  )
  .meta({ examples: [300] })
export const DayParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .meta({ examples: [23] })
export const F107ParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  )
  .meta({ examples: [120] })
export const F107AParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  )
  .meta({ examples: [120] })
export const GeodeticLatitudeParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  )
  .meta({ examples: [42] })
export const GeodeticLongitudeParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  )
  .meta({ examples: [42] })
export const HourParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .meta({ examples: [15] })
export const LatitudeParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  )
  .meta({ examples: [42] })
export const LongitudeParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  )
  .meta({ examples: [42] })
export const MinuteParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .meta({ examples: [10] })
export const MonthParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .meta({ examples: [5] })
export const UTCParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number(),
  )
  .meta({ examples: [2] })
export const YearParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .meta({ examples: [2020] })

export const getJb2008Handler = defineHandler({
  query: z.object({
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [2020] }),
    month: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [5] }),
    day: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [23] }),
    altitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [300] }),
    geodetic_latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [42] }),
    geodetic_longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [42] }),
    utc: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [2] }),
  }),
  response: z.object({
    at_alt_temp: z
      .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
      .exactOptional(),
    exospheric_temp: z
      .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
      .exactOptional(),
    total_mass_density: z
      .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
      .exactOptional(),
  }),
})

export const getNrlmsise00Handler = defineHandler({
  query: z.object({
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [2020] }),
    month: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [5] }),
    day: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [23] }),
    altitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [300] }),
    geodetic_latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [42] }),
    geodetic_longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [42] }),
    utc: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [2] }),
    f107a: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [120] })
      .exactOptional(),
    f107: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [120] })
      .exactOptional(),
    ap: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [30] })
      .exactOptional(),
  }),
  response: z.object({
    Ar_density: z
      .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
      .exactOptional(),
    H_density: z
      .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
      .exactOptional(),
    He_density: z
      .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
      .exactOptional(),
    N2_density: z
      .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
      .exactOptional(),
    N_density: z
      .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
      .exactOptional(),
    O2_density: z
      .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
      .exactOptional(),
    O_density: z
      .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
      .exactOptional(),
    anomalous_O_density: z
      .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
      .exactOptional(),
    ap: z.object({ value: z.number().exactOptional() }).exactOptional(),
    at_alt_temp: z
      .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
      .exactOptional(),
    exospheric_temp: z
      .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
      .exactOptional(),
    f107: z
      .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
      .exactOptional(),
    f107a: z
      .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
      .exactOptional(),
    total_mass_density: z
      .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
      .exactOptional(),
  }),
})

export const getWamIpeHandler = defineHandler({
  query: z.object({
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [42] }),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [42] }),
    altitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ examples: [300] }),
    year: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [2020] }),
    month: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [5] }),
    day: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [23] }),
    hour: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [15] }),
    minute: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [10] }),
  }),
  response: z
    .object({
      N2_density: z
        .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
        .meta({ description: 'Molecular nitrogen density in (/m3).\n' })
        .exactOptional(),
      O2_density: z
        .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
        .meta({ description: 'Moleculary oxygen density in (/m3).\n' })
        .exactOptional(),
      O_density: z
        .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
        .meta({ description: 'Oxygen atomic density in (/m3).\n' })
        .exactOptional(),
      eastward_wind_neutral: z
        .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
        .meta({ description: 'Easterly component of neutral wind velocity in (m/s).\n' })
        .exactOptional(),
      northward_wind_neutral: z
        .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
        .meta({ description: 'Northerly component of neutral wind velocity in (m/s).\n' })
        .exactOptional(),
      point: z
        .object({
          altitude: z.number().exactOptional(),
          latitude: z.number().exactOptional(),
          longitude: z.number().exactOptional(),
        })
        .meta({ description: 'The given point in the request.' })
        .exactOptional(),
      temp_neutral: z
        .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
        .meta({ description: 'Temperature of the atmosphere in (K).\n' })
        .exactOptional(),
      total_mass_density: z
        .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
        .meta({ description: 'Total mass density (kg/m3).\n' })
        .exactOptional(),
      upward_wind_neutral: z
        .object({ units: z.string().exactOptional(), value: z.number().exactOptional() })
        .meta({ description: 'Upward component of neutral wind velocity in (m/s).\n' })
        .exactOptional(),
    })
    .meta({
      examples: [
        {
          N2_density: { units: '/m3', value: 1.8508440362185578e25 },
          O2_density: { units: '/m3', value: 5.005040353829904e24 },
          O_density: { units: '/m3', value: 4279507561218048 },
          eastward_wind_neutral: { units: 'm/s', value: 0.15444904565811157 },
          northward_wind_neutral: { units: 'm/s', value: -9.831161499023438 },
          point: { altitude: 327.6, latitude: 30, longitude: 348 },
          temp_neutral: { units: 'K', value: 296.2078 },
          total_mass_density: { units: 'kg/m3', value: 4.124548465486878e-11 },
          upward_wind_neutral: { units: 'm/s', value: -0.00033221824560314417 },
        },
      ],
    }),
})
