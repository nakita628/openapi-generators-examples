import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  Ar_density: v.partial(v.object({ units: v.string(), value: v.number() })),
                  H_density: v.partial(v.object({ units: v.string(), value: v.number() })),
                  He_density: v.partial(v.object({ units: v.string(), value: v.number() })),
                  N2_density: v.partial(v.object({ units: v.string(), value: v.number() })),
                  N_density: v.partial(v.object({ units: v.string(), value: v.number() })),
                  O2_density: v.partial(v.object({ units: v.string(), value: v.number() })),
                  O_density: v.partial(v.object({ units: v.string(), value: v.number() })),
                  anomalous_O_density: v.partial(
                    v.object({ units: v.string(), value: v.number() }),
                  ),
                  ap: v.partial(v.object({ value: v.number() })),
                  at_alt_temp: v.partial(v.object({ units: v.string(), value: v.number() })),
                  exospheric_temp: v.partial(v.object({ units: v.string(), value: v.number() })),
                  f107: v.partial(v.object({ units: v.string(), value: v.number() })),
                  f107a: v.partial(v.object({ units: v.string(), value: v.number() })),
                  total_mass_density: v.partial(v.object({ units: v.string(), value: v.number() })),
                }),
              ),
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
    v.object({
      year: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [2020] }),
      ),
      month: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [5] }),
      ),
      day: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [23] }),
      ),
      altitude: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [300] }),
      ),
      geodetic_latitude: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [42] }),
      ),
      geodetic_longitude: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [42] }),
      ),
      utc: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [2] }),
      ),
      f107a: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [120] }),
        ),
      ),
      f107: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [120] }),
        ),
      ),
      ap: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [30] }),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
