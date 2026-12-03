import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const nrlmsise00Handler = new Hono().get(
  '/nrlmsise00',
  describeRoute({
    description: 'at specified conditions.\n',
    operationId: 'app.api.endpoints.NRLMSISE00.sample_atmosphere',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: {
              Ar_density: { units: '/m3', value: 345221344 },
              H_density: { units: '/m3', value: 846266302464 },
              He_density: { units: '/m3', value: 14137357762560 },
              N2_density: { units: '/m3', value: 7370196910080 },
              N_density: { units: '/m3', value: 424038367232 },
              O2_density: { units: '/m3', value: 285386670080 },
              O_density: { units: '/m3', value: 160525593870336 },
              anomalous_O_density: { units: '/m3', value: 2940371.25 },
              ap: { value: 3 },
              at_alt_temp: { units: 'K', value: 590.3972778320312 },
              exospheric_temp: { units: 'K', value: 590.4319458007812 },
              f107: { units: 'sfu', value: 70 },
              f107a: { units: 'sfu', value: 69.35802469135803 },
              total_mass_density: { units: 'kg/m3', value: 4.7264410267533474e-12 },
            },
            schema: resolver(
              z.object({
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
            ),
          },
        },
        description: 'Successful atmospheric density calculation',
      },
    },
    summary: 'Compute atmospheric composition, density, and temperatures\n',
    tags: ['nrlmsise00'],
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
  ),
  (c) => { throw new Error('Not implemented') },
)
