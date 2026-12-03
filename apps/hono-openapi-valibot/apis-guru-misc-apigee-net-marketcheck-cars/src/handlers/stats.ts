import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      api_key: v.optional(v.string()),
      country: v.optional(v.picklist(['us', 'ca']), 'us'),
      car_type: v.optional(v.picklist(['new', 'used']), 'used'),
      ymm: v.optional(v.string()),
      ymmt: v.optional(v.string()),
      taxonomy_vin: v.optional(v.string()),
      vin: v.optional(v.string()),
      state: v.optional(v.string()),
      city_state: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
