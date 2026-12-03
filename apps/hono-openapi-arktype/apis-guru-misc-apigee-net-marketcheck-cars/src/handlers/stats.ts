import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'api_key?': 'string',
      'country?': "'us' | 'ca'",
      'car_type?': "'new' | 'used'",
      'ymm?': 'string',
      'ymmt?': 'string',
      'taxonomy_vin?': 'string',
      'vin?': 'string',
      'state?': 'string',
      'city_state?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
