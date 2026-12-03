import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  PricingCountryResponseSchema,
  BadRequestErrorResponse,
  NotFoundErrorResponse,
  TooManyRequestsErrorResponse,
  UnauthorizedErrorResponse,
} from '../components'

export const getPricingHandler = new Hono().get(
  '/get-pricing/outbound/:type',
  describeRoute({
    description: 'Retrieves the pricing information based on the specified country.\n',
    operationId: 'retrievePricingCountry',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(PricingCountryResponseSchema) } },
        description: 'Pricing information for a specific country.',
      },
      '400': BadRequestErrorResponse,
      '401': UnauthorizedErrorResponse,
      '404': NotFoundErrorResponse,
      '429': TooManyRequestsErrorResponse,
    },
    summary: 'Retrieve outbound pricing for a specific country.',
    tags: ['Pricing'],
  }),
  validator('param', z.object({ type: z.string() })),
  validator(
    'query',
    z.object({ api_key: z.string(), api_secret: z.string(), country: z.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
