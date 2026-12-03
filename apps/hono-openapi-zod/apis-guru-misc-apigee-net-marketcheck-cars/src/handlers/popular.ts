import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema, PopularCarsSchema } from '../components'

export const popularHandler = new Hono().get(
  '/popular/cars',
  describeRoute({
    description: 'Get make model wise top 50 popular cars on national, state, city level',
    operationId: 'getPopularCars',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(PopularCarsSchema) } },
        description: 'List of most popular top 50 cars',
      },
      default: {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'Error',
      },
    },
    summary: 'Get make model wise top 50 popular cars on national, state, city level',
    tags: ['Cars Market API'],
  }),
  validator(
    'query',
    z.object({
      api_key: z.string().exactOptional(),
      state: z.string().exactOptional(),
      city_state: z.string().exactOptional(),
      car_type: z.enum(['new', 'used']),
      country: z.enum(['us', 'ca', 'US', 'CA']).default('us').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
