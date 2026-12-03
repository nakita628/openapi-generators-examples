import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  at_alt_temp: v.partial(v.object({ units: v.string(), value: v.number() })),
                  exospheric_temp: v.partial(v.object({ units: v.string(), value: v.number() })),
                  total_mass_density: v.partial(v.object({ units: v.string(), value: v.number() })),
                }),
              ),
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
