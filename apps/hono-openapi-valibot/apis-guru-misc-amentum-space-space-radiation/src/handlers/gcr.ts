import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { FluxAtEnergySchema } from '../components'

export const gcrHandler = new Hono().get(
  '/gcr/flux_dlr',
  describeRoute({
    description: 'for the given energy, atomic number, and date.\n',
    operationId: 'app.api.endpoints.GCR.calculate_dlr_flux',
    responses: {
      '200': {
        content: {
          'application/json': {
            example: { flux: { units: '/m^2/s/sr/(MeV/n)', value: 0.006709578488527858 } },
            schema: resolver(FluxAtEnergySchema),
          },
        },
        description: 'Successful flux calculation',
      },
    },
    summary: 'Calculate particle flux \n',
    tags: ['gcr'],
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
        v.metadata({ examples: [2017] }),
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
        v.metadata({ examples: [1] }),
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
        v.metadata({ examples: [1] }),
      ),
      z: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.metadata({ examples: [6] }),
      ),
      energy: v.pipe(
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
