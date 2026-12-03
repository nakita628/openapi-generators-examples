import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'api_key?': 'string',
      'state?': 'string',
      'city_state?': 'string',
      car_type: "'new' | 'used'",
      'country?': "'us' | 'ca' | 'US' | 'CA'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
