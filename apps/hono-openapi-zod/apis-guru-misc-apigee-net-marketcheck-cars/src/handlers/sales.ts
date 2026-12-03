import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      api_key: z.string().exactOptional(),
      car_type: z.enum(['new', 'used']).default('used').exactOptional(),
      make: z.string().exactOptional(),
      mm: z.string().exactOptional(),
      ymm: z.string().exactOptional(),
      ymmt: z.string().exactOptional(),
      taxonomy_vin: z.string().exactOptional(),
      state: z.string().exactOptional(),
      city_state: z.string().exactOptional(),
      vin: z.string().exactOptional(),
      country: z.enum(['us', 'ca', 'US', 'CA']).default('us').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
