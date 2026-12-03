import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const forecastHandler = new Hono().get(
  '/forecast',
  sValidator(
    'query',
    z.object({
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
  ),
  sValidator(
    'header',
    z.object({
      'x-access-token': z
        .string()
        .meta({
          description: 'This header is used to send data that contains your OpenUV API key',
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
