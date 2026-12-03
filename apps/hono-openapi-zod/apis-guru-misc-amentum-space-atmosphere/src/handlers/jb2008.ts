import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const jb2008Handler = new Hono().get(
  '/jb2008',
  describeRoute({
    description: 'under given conditions.\n',
    operationId: 'app.api.endpoints.JB2008.sample_atmosphere',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              at_alt_temp: { units: 'K', value: 667.005615234375 },
              exospheric_temp: { units: 'K', value: 666.522705078125 },
              total_mass_density: { units: 'kg/m3', value: 5.201439105817496e-12 },
            },
            schema: resolver(
              z.object({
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
            ),
          },
        },
        description: 'Successful atmospheric density calculation',
      },
    },
    summary: 'Compute atmospheric density and temperatures\n',
    tags: ['jb2008'],
  }),
  validator(
    'query',
    z.object({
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
  ),
  (c) => { throw new Error('Not implemented') },
)
