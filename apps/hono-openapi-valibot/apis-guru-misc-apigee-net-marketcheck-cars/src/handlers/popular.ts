import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      api_key: v.optional(v.string()),
      state: v.optional(v.string()),
      city_state: v.optional(v.string()),
      car_type: v.picklist(['new', 'used']),
      country: v.optional(v.picklist(['us', 'ca', 'US', 'CA']), 'us'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
