import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.pipe(
                v.partial(
                  v.object({
                    declination: v.pipe(
                      v.partial(v.object({ units: v.string(), value: v.number() })),
                      v.description(
                        'The angle in the horizontal plane between magnetic north and true north. Declination is positive when magnetic north is east of true north.\n',
                      ),
                    ),
                    grid_variation: v.pipe(
                      v.partial(v.object({ units: v.string(), value: v.number() })),
                      v.description(
                        'Referenced to grid north, referenced to 0 deg meridian of a polar stereographic projection.  Only defined for latitudes greater than 55 degrees and less than -55 degrees (arctic and antarctic).\n',
                      ),
                    ),
                    inclination: v.pipe(
                      v.partial(v.object({ units: v.string(), value: v.number() })),
                      v.description(
                        "Also known as 'dip', is the angle made between the horizontal plane and the magnetic field vector at some position. Positive inclination corresponds to a downward pointing. \n",
                      ),
                    ),
                    total_intensity: v.pipe(
                      v.partial(v.object({ units: v.string(), value: v.number() })),
                      v.description('Total magnetic field intensity in nano Teslas.\n'),
                    ),
                  }),
                ),
                v.metadata({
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
    v.object({
      altitude: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [10] }),
      ),
      latitude: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [80] }),
      ),
      longitude: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [100] }),
      ),
      year: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [2020.5] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
