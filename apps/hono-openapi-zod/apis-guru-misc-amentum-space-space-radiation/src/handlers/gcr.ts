import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [2017] }),
      month: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] }),
      day: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] }),
      z: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [6] }),
      energy: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [100] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
