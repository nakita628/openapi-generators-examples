import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DailyStatsSchema, ErrorSchema } from '../components'

export const statsHandler = new Hono().get(
  '/stats/car',
  describeRoute({
    description: 'National, state and city level stats for price, miles and dom',
    operationId: 'getDailyStats',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(DailyStatsSchema) } },
        description: 'Data with Market averages and stats',
      },
      default: {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'Error',
      },
    },
    summary: 'Price, Miles and Days on Market stats',
    tags: ['Cars Market API'],
  }),
  validator(
    'query',
    z.object({
      api_key: z.string().exactOptional(),
      country: z.enum(['us', 'ca']).default('us').exactOptional(),
      car_type: z.enum(['new', 'used']).default('used').exactOptional(),
      ymm: z.string().exactOptional(),
      ymmt: z.string().exactOptional(),
      taxonomy_vin: z.string().exactOptional(),
      vin: z.string().exactOptional(),
      state: z.string().exactOptional(),
      city_state: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
