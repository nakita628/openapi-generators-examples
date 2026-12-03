import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema, SalesSchema } from '../components'

export const salesHandler = new Hono().get(
  '/sales/car',
  describeRoute({
    description:
      'Get a sales count for city, state or national level by make, model, year, trim or taxonomy vin',
    operationId: 'getSalesCount',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(SalesSchema) } },
        description: 'Sales count for given parameters',
      },
      default: {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'Error',
      },
    },
    summary: 'Get sales count by make, model, year, trim or taxonomy vin',
    tags: ['Cars Market API'],
  }),
  validator(
    'query',
    type({
      'api_key?': 'string',
      'car_type?': "'new' | 'used'",
      'make?': 'string',
      'mm?': 'string',
      'ymm?': 'string',
      'ymmt?': 'string',
      'taxonomy_vin?': 'string',
      'state?': 'string',
      'city_state?': 'string',
      'vin?': 'string',
      'country?': "'us' | 'ca' | 'US' | 'CA'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
