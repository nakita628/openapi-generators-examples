import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      api_key: v.optional(v.string()),
      car_type: v.optional(v.picklist(['new', 'used']), 'used'),
      make: v.optional(v.string()),
      mm: v.optional(v.string()),
      ymm: v.optional(v.string()),
      ymmt: v.optional(v.string()),
      taxonomy_vin: v.optional(v.string()),
      state: v.optional(v.string()),
      city_state: v.optional(v.string()),
      vin: v.optional(v.string()),
      country: v.optional(v.picklist(['us', 'ca', 'US', 'CA']), 'us'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
