import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ProtectionResultSchema } from '../components'

export const protectionHandler = new Hono().get(
  '/protection',
  describeRoute({
    description:
      'Get daily protection time by location, UV Index from and UV Index to with 10 minutes accuracy. Optional altitide and ozone level could be provided.',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ProtectionResultSchema) } },
        description: '',
      },
    },
  }),
  validator(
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
  ),
  validator(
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
