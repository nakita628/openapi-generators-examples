import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ErrorSchema = z.object({ error: z.string() })

export type Error = z.infer<typeof ErrorSchema>

export const ForecastSchema = z.object({ uv: z.number(), uv_time: z.string() })

export type Forecast = z.infer<typeof ForecastSchema>

export const ForecastResultSchema = z
  .array(ForecastSchema)
  .refine((val) => new Set(val).size === val.length)

export type ForecastResult = z.infer<typeof ForecastResultSchema>

export const ProtectionResultSchema = z.object({
  ozone: z.number(),
  ozone_time: z.string(),
  uv: z.number(),
  uv_max: z.number(),
  uv_max_time: z.string(),
  uv_time: z.string(),
})

export type ProtectionResult = z.infer<typeof ProtectionResultSchema>

export const UvIndexResultSchema = z.object({
  from_time: z.string(),
  from_uv: z.number(),
  to_time: z.string(),
  to_uv: z.number(),
})

export type UvIndexResult = z.infer<typeof UvIndexResultSchema>

export const getForecastHandler = defineHandler({
  query: z.object({
    lat: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'latitude, from -90.00 to 90.00', examples: [78.67] }),
    lng: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'longitude, from -180.00 to 180.00', examples: [115.67] }),
    alt: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({
        description:
          'Altitude in meters, from 0 to 10000m, 0m by default. If provided the altitude correction factor will be applied to clear sky sea level UV Index value.',
        examples: [1050],
      })
      .exactOptional(),
    ozone: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({
        description:
          'Ozone in du (Dobson Units), from 100 to 550du, the latest forecast from OMI dataset is used by default.',
        examples: [304.5],
      })
      .exactOptional(),
    dt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'UTC datetime in ISO-8601 format, now by default. Use that parameter to get UV Index Forecast for any point in time.',
        examples: ['2018-02-04T04:39:06.467Z'],
      })
      .exactOptional(),
  }),
  header: z.object({
    'x-access-token': z
      .string()
      .meta({ description: 'This header is used to send data that contains your OpenUV API key' }),
  }),
  response: z.array(ForecastResultSchema),
})

export const getProtectionHandler = defineHandler({
  query: z.object({
    lat: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'latitude, from -90.00 to 90.00', examples: [78.67] }),
    lng: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'longitude, from -180.00 to 180.00', examples: [115.67] }),
    from: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({
        description: 'UV Index from value for protection datetime lookup. From 0 to 40.',
        examples: [2.5],
      }),
    to: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({
        description: 'UV Index to value for protection datetime lookup. From 0 to 40.',
        examples: [3.6],
      }),
    alt: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({
        description:
          'Altitude in meters, from 0 to 10000m, 0m by default. If provided the altitude correction factor will be applied to clear sky sea level UV Index value.',
        examples: [1050],
      })
      .exactOptional(),
    ozone: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({
        description:
          'Ozone in du (Dobson Units), from 100 to 550du, the latest forecast from OMI dataset is used by default.',
        examples: [304.5],
      })
      .exactOptional(),
  }),
  header: z.object({
    'x-access-token': z
      .string()
      .meta({ description: 'This header is used to send data that contains your OpenUV API key' }),
  }),
  response: ProtectionResultSchema,
})

export const getUvHandler = defineHandler({
  query: z.object({
    lat: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'latitude, from -90.00 to 90.00', examples: [78.67] }),
    lng: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({ description: 'longitude, from -180.00 to 180.00', examples: [115.67] }),
    alt: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({
        description:
          'Altitude in meters, from 0 to 10000m, 0m by default. If provided the altitude correction factor will be applied to clear sky sea level UV Index value.',
        examples: [1050],
      })
      .exactOptional(),
    ozone: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .meta({
        description:
          'Ozone in du (Dobson Units), from 100 to 550du, the latest forecast from OMI dataset is used by default.',
        examples: [304.5],
      })
      .exactOptional(),
    dt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'UTC datetime in ISO-8601 format, now by default. Use that parameter to get UV Index Forecast for any point in time.',
        examples: ['2018-02-04T04:39:06.467Z'],
      })
      .exactOptional(),
  }),
  header: z.object({
    'x-access-token': z
      .string()
      .meta({ description: 'This header is used to send data that contains your OpenUV API key' }),
  }),
  response: UvIndexResultSchema,
})
