import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const magneticFieldHandler = new Hono().get(
  '/magnetic_field',
  describeRoute({
    description: 'at specified conditions.\n',
    operationId: 'app.api_wmm.endpoints.WMM.magnetic_field',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z
                .object({
                  declination: z
                    .object({
                      units: z.string().exactOptional(),
                      value: z.number().exactOptional(),
                    })
                    .meta({
                      description:
                        'The angle in the horizontal plane between magnetic north and true north. Declination is positive when magnetic north is east of true north.\n',
                    })
                    .exactOptional(),
                  grid_variation: z
                    .object({
                      units: z.string().exactOptional(),
                      value: z.number().exactOptional(),
                    })
                    .meta({
                      description:
                        'Referenced to grid north, referenced to 0 deg meridian of a polar stereographic projection.  Only defined for latitudes greater than 55 degrees and less than -55 degrees (arctic and antarctic).\n',
                    })
                    .exactOptional(),
                  inclination: z
                    .object({
                      units: z.string().exactOptional(),
                      value: z.number().exactOptional(),
                    })
                    .meta({
                      description:
                        "Also known as 'dip', is the angle made between the horizontal plane and the magnetic field vector at some position. Positive inclination corresponds to a downward pointing. \n",
                    })
                    .exactOptional(),
                  total_intensity: z
                    .object({
                      units: z.string().exactOptional(),
                      value: z.number().exactOptional(),
                    })
                    .meta({ description: 'Total magnetic field intensity in nano Teslas.\n' })
                    .exactOptional(),
                })
                .meta({
                  examples: [
                    {
                      declination: { units: 'Deg', value: 34.144142150878906 },
                      grid_variation: { units: -65.8558578491211, value: 'Deg' },
                      inclination: { units: 'Deg', value: 87.98262786865234 },
                      total_intensity: { units: 'nT', value: 58421.87109375 },
                    },
                  ],
                }),
            ),
          },
        },
        description: 'Successful magnetic field intensity calculation',
      },
    },
    summary:
      'Calculate magnetic declination, inclination, total field intensity, and grid variation\n',
  }),
  validator(
    'query',
    z.object({
      altitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [10] }),
      latitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [80] }),
      longitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] }),
      year: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [2020.5] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
